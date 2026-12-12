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
      <div>
        <h2 id="home-faq-heading">Common questions</h2>
        <Link href="/contact">Contact Nuclear Hustle →</Link>
      </div>
      <div>
        {HOME_FAQ_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={"faq-" + group.id}>
            <h3 id={"faq-" + group.id}>{group.label}</h3>
            {group.items.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
            {group.id === "employers" && (
              <Link href={POST_JOB_HREF}>Post a job for free →</Link>
            )}
          </section>
        ))}
      </div>
    </section>
  );
}
