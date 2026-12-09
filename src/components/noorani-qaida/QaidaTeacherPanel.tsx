import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CONTACT, TRIAL, TRIAL_OFFER } from "@/lib/academyFacts";

const WHATSAPP_TEXT =
  "Assalamu Alaikum. I would like a live Noorani Qaida teacher for my child and the free trial sessions. Please share tutor availability.";

type Props = {
  /** Short lead-in shown in bold; defaults to the Qaida hub wording. */
  title?: string;
  /** Show the one-line identity statement (used once per page). */
  showIdentity?: boolean;
};

/**
 * Calm, additive "learn with a live teacher" panel for the free Qaida pages.
 * It deliberately has no heading element so the protected heading outline
 * of the Qaida hub and games pages stays unchanged.
 */
export default function QaidaTeacherPanel({
  title = "Learn Qaida with a live teacher",
  showIdentity = true,
}: Props) {
  const whatsappUrl = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
  return (
    <aside
      aria-label={title}
      style={{
        margin: "1.5rem 0",
        background: "rgba(10,110,79,.06)",
        border: "1px solid rgba(10,110,79,.18)",
        borderLeft: "4px solid var(--emerald)",
        borderRadius: 14,
        padding: "18px 22px",
      }}
    >
      <p style={{ margin: "0 0 6px", fontWeight: 700, color: "var(--charcoal)", fontSize: "1.02rem" }}>{title}</p>
      <p style={{ margin: "0 0 12px", color: "var(--muted)", fontSize: ".93rem", lineHeight: 1.65 }}>
        The free tools help between lessons. A live one-to-one teacher listens to each sound, corrects it at once and
        follows the same 11-module path. Start with {TRIAL_OFFER}, no card needed.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 18px", alignItems: "center" }}>
        <Link href="/courses/noorani-qaida-online" className="btn-primary-np" style={{ padding: "10px 18px", fontSize: ".9rem" }}>
          Noorani Qaida online classes →
        </Link>
        <WhatsAppLink
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--emerald)", fontWeight: 700, fontSize: ".9rem" }}
        >
          Ask on WhatsApp about {TRIAL.classes} free trial sessions
        </WhatsAppLink>
      </div>
      {showIdentity && (
        <p style={{ margin: "12px 0 0", color: "var(--muted)", fontSize: ".8rem" }}>
          This free Noorani Qaida hub is made by NoorPath Academy (noorpath.online), an online academy for live
          one-to-one Quran classes.
        </p>
      )}
    </aside>
  );
}
