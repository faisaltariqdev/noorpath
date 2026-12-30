import Image from "next/image";
import { TRIAL } from "@/lib/academyFacts";

const steps = [
  {
    image: "/marketing/home-step-choose-time.png",
    alt: "Cartoon of a child pointing at a calendar with one lesson day ticked",
    title: "Pick a time",
    text: `Book ${TRIAL.classes} free ${TRIAL.durationMinutes}-minute lessons. Tell us the age, level and times that suit you.`,
  },
  {
    image: "/marketing/home-step-live-lesson.png",
    alt: "Cartoon of a child saying the letter Ba while a tutor on a tablet screen points to it",
    title: "Meet your tutor live",
    text: "One tutor, one learner, on Zoom or Google Meet. The tutor listens and corrects each sound.",
  },
  {
    image: "/marketing/home-step-practise.png",
    alt: "Cartoon of a happy child beside a practice list of Arabic letters with stars",
    title: "Practise between lessons",
    text: "Children can play free letter games at home. Adults get one clear thing to repeat.",
  },
] as const;

export default function HowClassesWork() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" style={{ background: "#fff" }}>
      <div className="max-w-[1200px] mx-auto px-4">
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <span className="section-eyebrow">How it works</span>
          <h2 id="how-it-works-heading" className="section-title">
            Your first online Quran class in <em className="accent">3 steps</em>
          </h2>
        </div>
        <ol className="home-steps">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Image
                src={step.image}
                alt={step.alt}
                width={960}
                height={622}
                sizes="(max-width: 768px) 100vw, 380px"
                loading="lazy"
              />
              <h3>
                <span aria-hidden="true">{i + 1}</span> {step.title}
              </h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
