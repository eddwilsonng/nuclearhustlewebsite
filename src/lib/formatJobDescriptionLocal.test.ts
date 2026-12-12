import assert from "node:assert/strict";
import test from "node:test";
import { formatJobDescriptionLocal } from "./formatJobDescriptionLocal";

test("experience lines stay one qualification each", () => {
  const raw = `
Key Qualifications and Skills
Bachelor's degree in engineering or a related technical discipline.
15+ years in nuclear engineering environments.
Experience with EDMS and CMIS systems, including data structures.
Experience managing configuration teams aligned with traceability requirements.
Preferred Qualifications
Prior director experience in configuration management.
`;
  const sd = formatJobDescriptionLocal(raw, "Director, Configuration Management");
  const quals = sd.qualifications?.split("\n") ?? [];
  assert.ok(quals.some((line) => line.startsWith("- Bachelor's degree")));
  assert.ok(quals.some((line) => line.includes("15+ years")));
  assert.ok(quals.some((line) => line.startsWith("- Experience with EDMS")));
  assert.ok(quals.some((line) => line.startsWith("- Experience managing")));
  assert.equal(quals.some((line) => /^- with EDMS/.test(line)), false);
  assert.match(sd.desired ?? "", /Prior director experience/);
});

test("flattened duty verbs become separate bullets", () => {
  const raw = `
Position Specific Description The Maintenance Technician oversees facility and maintenance tasks at the plant. In this role you will keep the equipment safe.
Job Duties & Responsibilities Facility Duties Performs plant laundry tasks, including collecting and surveying supplies Operates decontamination equipment, including a high-pressure washer Maintains grounds, including lawn care and snow removal Serves as firewatch and confined space attendant
Qualifications: High School Diploma or GED required
`;
  const sd = formatJobDescriptionLocal(raw, "Maintenance Technician");
  const duties = sd.responsibilities?.split("\n") ?? [];
  assert.ok(duties.some((line) => /Performs plant laundry/.test(line)));
  assert.ok(duties.some((line) => /Operates decontamination/.test(line)));
  assert.ok(duties.some((line) => /Maintains grounds/.test(line)));
  assert.ok(duties.some((line) => /Serves as firewatch/.test(line)));
  assert.ok((sd.about ?? "").includes("Maintenance Technician"));
  assert.equal(/largest wholesale/.test(sd.about ?? ""), false);
});

test("inline qualifications and preferred lines leave the duty list", () => {
  const raw = `
About the role: As a Mechanical Assembler you will build first-of-a-kind equipment and report to the Operations Manager. You will be 100% onsite.
Key Responsibilities: Small assembly builds Large assembly builds Perform assembly activities without guidance Use overhead cranes Operate forklifts Qualifications: High School Diploma or GED required 2+ years of experience CNC operator experience preferred Production welding experience preferred
The hourly pay range for this position is estimated to be $23.00 to $28.00 per hour.
`;
  const sd = formatJobDescriptionLocal(raw, "Mechanical Assembler");
  const duties = sd.responsibilities ?? "";
  const quals = sd.qualifications ?? "";
  assert.match(duties, /Perform assembly activities/);
  assert.match(duties, /Operate forklifts/);
  assert.equal(/High School Diploma/.test(duties), false);
  assert.match(quals, /High School Diploma/);
  assert.match(quals, /2\+ years of experience/);
  assert.match(sd.desired ?? "", /CNC operator experience preferred/);
  assert.match(sd.desired ?? "", /Production welding experience preferred/);
  assert.match(sd.notices ?? "", /\$23\.00 to \$28\.00/);
  assert.equal(/Why Westinghouse/.test(sd.notices ?? ""), false);
  assert.match(sd.location_details ?? "", /On-site/);
});

test("glued requirement lines and brochure about stay split", () => {
  const raw = `
Xcel Energy (NASDAQ: XEL) is a leading energy provider and Fortune 500 company, dedicated to serving millions of electricity and natural gas customers across eight states.
Job Summary The Armed Nuclear Security Officer protects the station. Primary duties include defending the site and operating security equipment.
Minimum Qualifications Must be at least 21 years of age Must have a High School diploma or GED Must be able to obtain and maintain nuclear unescorted access
Employees are rewarded with a competitive salary and comprehensive benefits package which includes health and a 401k match.
`;
  const sd = formatJobDescriptionLocal(raw, "Armed Nuclear Security Officer");
  const quals = sd.qualifications?.split("\n") ?? [];
  assert.ok(quals.some((line) => /21 years of age/.test(line)));
  assert.ok(quals.some((line) => /High School diploma/.test(line)));
  assert.ok(quals.some((line) => /unescorted access/.test(line)));
  assert.equal(quals.some((line) => line.length > 220), false);
  assert.equal(/fortune 500|leading energy provider/i.test(sd.about ?? ""), false);
  assert.equal(/competitive salary|401k/i.test(sd.responsibilities ?? ""), false);
});

test("dash-glued duties and diploma-must lists split", () => {
  const raw = `
Primary Duties Support development and integration of project schedules with station outage schedules -Evaluate project risks and coordinate mitigation strategies -Coordinate emergent project work and schedule impacts
Required High school diploma or GED Must have sufficient technical background for NRC license training Must be able to pass a background check
`;
  const sd = formatJobDescriptionLocal(raw, "Nuclear Project Construction Coordinator");
  const duties = sd.responsibilities?.split("\n") ?? [];
  const quals = sd.qualifications?.split("\n") ?? [];
  assert.ok(duties.some((line) => /integration of project schedules/.test(line)));
  assert.ok(duties.some((line) => /Evaluate project risks/.test(line)));
  assert.ok(duties.some((line) => /Coordinate emergent project work/.test(line)));
  assert.ok(quals.some((line) => /High school diploma/.test(line)));
  assert.ok(quals.some((line) => /NRC license training/.test(line)));
  assert.equal(duties.some((line) => line.length > 320), false);
});

test("a capital word after the or or stays on the same bullet", () => {
  const raw = `
Job Duties Support the Emergency Response Organization by obtaining qualification for positions owned by the Training Section. Cultivate a close working relationship with the Operations organization.
Qualifications Bachelor's degree in Engineering, Science, or Technical field, or 13 years related experience.
`;
  const sd = formatJobDescriptionLocal(raw, "Nuclear Station Instructor");
  assert.match(sd.responsibilities ?? "", /owned by the Training Section/);
  assert.match(sd.responsibilities ?? "", /with the Operations organization/);
  assert.match(sd.qualifications ?? "", /Technical field, or 13 years/);
});

test("description-of-duties header does not become the about line", () => {
  const raw = `
Job Description DESCRIPTION OF DUTIES: Duties include but are not limited to: 1) Performs or directs the daily activities of Radiation Protection Technicians at the station. Works with little or no direct supervision. 2) Attends meetings and training as required or requested.
`;
  const sd = formatJobDescriptionLocal(raw, "Sr Radiation Protection Tech");
  assert.equal(/^description of$/i.test(sd.about ?? ""), false);
  assert.match(sd.responsibilities ?? "", /Radiation Protection Technicians/);
  assert.match(sd.responsibilities ?? "", /Attends meetings/);
});
