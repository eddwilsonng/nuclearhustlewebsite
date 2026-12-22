import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, PanelsTopLeft, ListStart } from "lucide-react";
import "../crew.css";
import "./pricing.css";
import { createClient } from "@/lib/supabase/server";
import { JOB_DURATION_DAYS } from "@/lib/jobs/expiry";
import {
  FEATURED_DURATION_DAYS,
  FEATURED_PRICE_CENTS,
  featuredPlacementSentence,
  featuredPriceLabel,
} from "@/lib/jobs/featuredOffer";
import { LEGAL_EMAIL } from "@/lib/legal";
import { generateBreadcrumbSchema } from "@/lib/seo/schema";
import { POST_JOB_HREF } from "@/components/site-nav";

const PRICE = featuredPriceLabel();
const SITE = "https://www.nuclearhustle.com";

export const metadata: Metadata = {
  title: "Featured Job Pricing | Nuclear Hustle",
  description: `List a US nuclear role free for ${JOB_DURATION_DAYS} days. Feature it for ${PRICE}: pinned for ${FEATURED_DURATION_DAYS} days on the board and homepage, and included in every Monday digest during that window.`,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Featured Job Pricing | Nuclear Hustle",
    description: `A listing is free for ${JOB_DURATION_DAYS} days. Featuring it is ${PRICE} for ${FEATURED_DURATION_DAYS} days.`,
    type: "website",
    url: `${SITE}/pricing`,
  },
};

const STANDARD_INCLUDES = [
  "Live on the board, including the matching state and role pages",
  "Applicants go to your careers URL, or you take applications by email with the CV attached",
  "You manage the listing from the employer dashboard",
];

export default async function PricingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: `${SITE}/` },
    { name: "Pricing", url: `${SITE}/pricing` },
  ]);

  const offers = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Featured job pricing",
    url: `${SITE}/pricing`,
    description: featuredPlacementSentence(),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Offer",
            name: "Standard listing",
            price: "0",
            priceCurrency: "USD",
            description: `A nuclear job listing, live for ${JOB_DURATION_DAYS} days.`,
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Offer",
            name: "Featured listing",
            price: String(FEATURED_PRICE_CENTS / 100),
            priceCurrency: "USD",
            description: featuredPlacementSentence(),
          },
        },
      ],
    },
  };

  return (
    <div className="crew pricing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offers) }}
      />

      <section className="pricing-hero">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Employers &nbsp; / &nbsp; Pricing</div>
            <h1>
              Post a nuclear <br />
              job for free.
            </h1>
            <p className="intro">
              List your US opening for <b>{JOB_DURATION_DAYS} days</b> on the
              job board and matching state and role pages.
            </p>
            <div className="actions">
              <Link className="cta" href={POST_JOB_HREF}>
                Post a job for free <ArrowRight aria-hidden size={22} />
              </Link>
              {!user && <Link href="/login">Log in</Link>}
            </div>
            <a className="pitch" href="#featured">
              <span>★ &nbsp; Get featured</span>
              <span>
                {PRICE} once · {FEATURED_DURATION_DAYS} days ↓
              </span>
            </a>
          </div>
          <PlacementSample />
        </div>
      </section>
      <section id="featured" className="upgrade">
        <div className="wrap">
          <div className="offer">
            <div>
              <div className="eyebrow">Optional upgrade</div>
              <h2>★ Featured listing</h2>
            </div>
            <div className="price">
              <b>{PRICE}</b>
              <span>
                One payment
                <br />
                {FEATURED_DURATION_DAYS} days of promotion
              </span>
            </div>
          </div>
          <div className="perks">
            <div>
              <ListStart aria-hidden />
              <h3>Top of the job board</h3>
              <p>
                Your job stays in the pinned group with a Featured badge as new
                roles arrive.
              </p>
            </div>
            <div>
              <PanelsTopLeft aria-hidden />
              <h3>Homepage spotlight</h3>
              <p>
                Your opening appears in Featured jobs, above the latest
                listings.
              </p>
            </div>
            <div>
              <Mail aria-hidden />
              <h3>Every Monday digest</h3>
              <p>
                Reach subscribers by email each Monday while your job is
                featured.
              </p>
            </div>
          </div>
          <p className="how">
            Choose Featured when you post or upgrade later from your dashboard.
            You pay separately at checkout.
          </p>
        </div>
      </section>
      <section className="wrap standard">
        <div>
          <h2>Standard listing</h2>
          <b>Free for {JOB_DURATION_DAYS} days</b>
        </div>
        <div>
          <h3>Included with every post</h3>
          <ul>
            {STANDARD_INCLUDES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap faq">
        <h2>Before you post</h2>
        <div>
          <details>
            <summary>When do I pay?</summary>
            <p>
              Posting is free. You can add Featured when you post or later from
              your dashboard. You pay {PRICE} once at a separate Stripe
              checkout. The {FEATURED_DURATION_DAYS} days start when the job is
              marked Featured. There’s no subscription.
            </p>
          </details>
          <details>
            <summary>What if I fill the job early?</summary>
            <p>
              Once the job is featured, the fee is nonrefundable even if you
              close the listing early. If you pay and it never goes live as
              Featured, you get a full refund.
            </p>
          </details>
          <details>
            <summary>Can I get an invoice or post multiple roles?</summary>
            <p>
              Email <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a> for help
              with multiple openings or an invoice before payment.
            </p>
          </details>
          <p>
            <Link href="/terms">Terms and conditions</Link> &nbsp; · &nbsp;{" "}
            <Link href="/contact">Contact us</Link>
          </p>
        </div>
      </section>
    </div>
  );
}

function PlacementSample() {
  return (
    <div className="sample">
      <Image
        className="hat"
        src="/crew/helmet.svg"
        width={184}
        height={138}
        alt=""
        unoptimized
      />
      <div className="paper">
        <fieldset>
          <legend className="eyebrow">Sample job board</legend>
          <div className="choices">
            <label>
              <input
                type="radio"
                className="sr-only"
                name="placement"
                value="standard"
              />
              Standard · $0
            </label>
            <label>
              <input
                type="radio"
                className="sr-only"
                name="placement"
                value="featured"
                defaultChecked
              />
              Featured · {PRICE}
            </label>
          </div>
        </fieldset>
        <div className="jobs" aria-hidden="true">
          <div className="job yours">
            <span className="mark">Y</span>
            <div>
              <b>Site Reactor Engineer</b>
              <small>Your company · Byron, IL</small>
            </div>
            <strong>★ Featured</strong>
          </div>
          <div className="job">
            <span className="mark">R</span>
            <div>
              <b>Radiation Protection Technician</b>
              <small>Richland, WA</small>
            </div>
          </div>
          <div className="job">
            <span className="mark">E</span>
            <div>
              <b>Electrical Designer</b>
              <small>Charlotte, NC</small>
            </div>
          </div>
        </div>
        <div className="channels paid">
          <span>Homepage spotlight</span>
          <span>Monday digest</span>
        </div>
        <div className="channels free">
          <span>State page</span>
          <span>Role page</span>
        </div>
      </div>
      <div className="note" role="status">
        <span className="paid">
          Featured · Pinned, plus homepage and email placement.
        </span>
        <span className="free">Standard · Newer jobs appear above yours.</span>
      </div>
    </div>
  );
}
