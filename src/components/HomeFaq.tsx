import { POST_JOB_HREF } from "@/components/site-nav";
import Link from "next/link";
import { HOME_FAQ_GROUPS, HOME_FAQS } from "@/lib/seo/homeFaq";
import { generateFaqSchema } from "@/lib/seo/schema";

export function HomeFaq() {
  const schema = generateFaqSchema(HOME_FAQS);

  return (
    <section className="crew-help crew-wrap" aria-labelledby="home-faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <h2 id="home-faq-heading">How it works</h2>
      <div>
        {HOME_FAQ_GROUPS.map((group) => (
          <details key={group.id}>
            <summary>
              {group.id === "seekers"
                ? "Finding and applying for jobs"
                : "Posting and featuring a job"}
            </summary>
            {group.items.map((item) => (
              <div key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
            {group.id === "employers" && (
              <Link href={POST_JOB_HREF}>Post a job →</Link>
            )}
          </details>
        ))}
        <Link href="/contact">Contact Nuclear Hustle →</Link>
      </div>
    </section>
  );
}
