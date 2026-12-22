// May OEWS national and state workbooks. See docs/crew-call/salary/README.md.
// prior contains the May 2021–24 national annual medians in nominal USD.
export const roles = [
  {
    name: "Nuclear engineer",
    short: "Engineer",
    soc: "17-2161",
    jobs: 15280,
    p10: 92960,
    p25: 108690,
    median: 133970,
    p75: 163630,
    p90: 196290,
    prior: [120380, 122480, 125460, 127520],
  },
  {
    name: "Nuclear power reactor operator",
    short: "Operator",
    soc: "51-8011",
    jobs: 5150,
    p10: 98640,
    p25: 109440,
    median: 122890,
    p75: 130490,
    p90: 149310,
    prior: [104260, 115870, 120350, 122610],
  },
  {
    name: "Nuclear technician",
    short: "Technician",
    soc: "19-4051",
    jobs: 6470,
    p10: 73150,
    p25: 99110,
    median: 110240,
    p75: 123990,
    p90: 133600,
    prior: [99340, 100420, 101740, 104240],
  },
] as const;
export const years = [2021, 2022, 2023, 2024, 2025];
export const series = roles.map((role) => [...role.prior, role.median]);
export const usd = (value: number) => "$" + value.toLocaleString("en-US");
export const workbook = (year: number, area = "nat") =>
  "https://www.bls.gov/oes/special-requests/oesm" +
  String(year).slice(-2) +
  area +
  ".zip";
// All 17-2161 rows. BLS marks unpublished medians with an asterisk.
export const states: { area: string; median: number | null }[] = [
  { area: "Alabama", median: 132570 },
  { area: "California", median: 172400 },
  { area: "District of Columbia", median: 195190 },
  { area: "Florida", median: 135400 },
  { area: "Georgia", median: 132440 },
  { area: "Idaho", median: 133970 },
  { area: "Illinois", median: 134510 },
  { area: "Maine", median: 123780 },
  { area: "Maryland", median: 157960 },
  { area: "Massachusetts", median: 145760 },
  { area: "Michigan", median: 129940 },
  { area: "New Mexico", median: 164300 },
  { area: "New York", median: 141200 },
  { area: "North Carolina", median: 131850 },
  { area: "Ohio", median: null },
  { area: "Pennsylvania", median: 133250 },
  { area: "South Carolina", median: 126570 },
  { area: "Tennessee", median: null },
  { area: "Texas", median: 128340 },
  { area: "Virginia", median: 128890 },
  { area: "Washington", median: 129480 },
];
