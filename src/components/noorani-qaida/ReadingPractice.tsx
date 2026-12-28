import { readingChecks } from "@/data/noorani-qaida/readingChecks";

export default function ReadingPractice({ slug }: { slug: string }) {
  const check = readingChecks[slug];
  if (!check) return null;
  return (
    <div className="mt-6 rounded-2xl border border-emerald-900/15 bg-emerald-50/60 p-5 sm:p-7">
      <h3>Try it before you look at the answer</h3>
      <p>{check.prompt}</p>
      <p lang="ar" dir="rtl" className="arabic" style={{ fontSize: "2.3rem", lineHeight: 2.2, textAlign: "center", wordSpacing: ".45em" }}>{check.sample}</p>
      <details>
        <summary className="cursor-pointer py-3 font-bold text-emerald-900">Check your answer</summary>
        <p>{check.explanation}</p>
      </details>
    </div>
  );
}
