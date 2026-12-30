import Image from "next/image";
import Link from "next/link";
import {
  BookOpenCheck,
  ClipboardList,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const PORTAL_URL = "https://admin.noorpath.online/";

const highlights = [
  {
    icon: TrendingUp,
    title: "Daily progress",
    desc: "See which lessons are done.",
  },
  {
    icon: BookOpenCheck,
    title: "Homework & quizzes",
    desc: "Check what is due before the next class.",
  },
  {
    icon: ClipboardList,
    title: "Reports & attendance",
    desc: "See class history and tutor updates.",
  },
  {
    icon: Smartphone,
    title: "Works on mobile",
    desc: "Open it on your phone or tablet.",
  },
] as const;

export default function ParentPortalSection() {
  return (
    <section
      id="parent-portal"
      aria-labelledby="parent-portal-heading"
      style={{
        background: "linear-gradient(180deg, #fff 0%, var(--ivory) 55%, #fff 100%)",
        padding: "72px 0",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <span
              className="section-eyebrow"
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <Sparkles size={13} /> Parent Portal
            </span>
            <h2 id="parent-portal-heading" className="section-title">
              Stay Close to Your Child&apos;s{" "}
              <em className="accent">Quran Journey</em>
            </h2>
            <p className="section-desc" style={{ marginBottom: 18 }}>
              Every enrolled family gets a secure{" "}
              <strong style={{ color: "var(--charcoal)" }}>Parent Portal</strong> for
              all their children, on phone or computer.
            </p>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginBottom: 28,
              }}
            >
              {highlights.map(({ icon: Icon, title, desc }) => (
                <li
                  key={title}
                  style={{
                    display: "flex",
                    gap: 14,
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      width: 42,
                      height: 42,
                      flexShrink: 0,
                      borderRadius: 12,
                      background: "rgba(10,110,79,.1)",
                      color: "var(--emerald)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={20} />
                  </span>
                  <span>
                    <span
                      style={{
                        display: "block",
                        fontWeight: 700,
                        color: "var(--charcoal)",
                        fontSize: ".95rem",
                        marginBottom: 3,
                      }}
                    >
                      {title}
                    </span>
                    <span
                      style={{
                        color: "var(--muted)",
                        fontSize: ".86rem",
                        lineHeight: 1.65,
                      }}
                    >
                      {desc}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-np"
              >
                Open Parent Portal →
              </a>
              <Link href="/free-quran-classes-online" className="btn-outline-np">
                Start Free Trial
              </Link>
            </div>
            <p style={{ marginTop: 12, fontSize: ".78rem", color: "var(--muted)" }}>
              Portal login:{" "}
              <a
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--emerald)", fontWeight: 600 }}
              >
                admin.noorpath.online
              </a>
              {" · "}
              Credentials are shared privately after enrolment.
            </p>
          </div>

          <figure style={{ margin: 0 }}>
            <div
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow-md)",
                background: "#fff",
              }}
            >
              <Image
                src="/marketing/parent-portal-promo.jpg"
                alt="NoorPath Parent Portal — Family Hub on laptop and secure login on mobile for homework, progress, and attendance"
                width={1600}
                height={1066}
                sizes="(max-width: 1024px) 100vw, 560px"
                loading="lazy"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
            <figcaption
              style={{
                marginTop: 12,
                textAlign: "center",
                fontSize: ".8rem",
                color: "var(--muted)",
                lineHeight: 1.5,
              }}
            >
              Family Hub · homework · daily progress · quizzes · attendance — on web
              and mobile
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
