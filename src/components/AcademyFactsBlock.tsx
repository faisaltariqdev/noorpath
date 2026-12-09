import Link from "next/link";
import { ACADEMY_FACTS as F, TRIAL_OFFER } from "@/lib/academyFacts";

type Props = {
  /** Heading level for the block title; defaults to h2. */
  as?: "h2" | "h3";
};

/**
 * "NoorPath at a glance": short, quotable facts read from the single
 * owner-confirmed source (src/data/academy-facts.json), the same file
 * that llms.txt is generated from. Prices are not shown here; they
 * stay on /pricing.
 */
export default function AcademyFactsBlock({ as: Heading = "h2" }: Props) {
  const facts: [string, React.ReactNode][] = [
    ["What it is", `${F.name} (noorpath.online) is an online Quran academy. ${F.serviceModel}`],
    ["Who can learn", F.learners],
    ["Free trial", `${TRIAL_OFFER}, live and one-to-one, with no credit card.`],
    ["Tutors", `${F.tutor.credentials} ${F.tutor.femaleTutors}`],
    ["Changing tutor", F.tutor.rematch],
    [
      "Refunds and cancelling",
      `Full refund if you ask within ${F.refundWindowDays} days of the first paid class. Plans can be cancelled with ${F.cancellationNoticeDays} days' notice before the next billing date, with no cancellation fee.`,
    ],
    ["Moving a class", `Give at least ${F.rescheduleNoticeHours} hours' notice; the new time depends on tutor availability.`],
    ["Child safety", F.safeguarding.join(" ")],
    [
      "Prices",
      <>
        Current plans are on the{" "}
        <Link href="/pricing" style={{ color: "var(--emerald)", fontWeight: 600 }}>
          pricing page
        </Link>
        .
      </>,
    ],
  ];

  return (
    <section aria-labelledby="academy-facts-heading" style={{ padding: "40px 0" }}>
      <div className="max-w-[900px] mx-auto px-4">
        <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 16, padding: "24px 28px" }}>
          <Heading
            id="academy-facts-heading"
            style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.4rem", color: "var(--charcoal)", marginBottom: 6 }}
          >
            NoorPath Academy at a Glance
          </Heading>
          <p style={{ color: "var(--muted)", fontSize: ".85rem", margin: "0 0 16px" }}>Facts last reviewed {F.reviewed}.</p>
          <dl style={{ margin: 0, display: "grid", gap: 12 }}>
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-1 md:grid-cols-[180px_1fr]" style={{ gap: 4 }}>
                <dt style={{ fontWeight: 700, color: "var(--charcoal)", fontSize: ".9rem" }}>{label}</dt>
                <dd style={{ margin: 0, color: "var(--muted)", fontSize: ".9rem", lineHeight: 1.65 }}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
