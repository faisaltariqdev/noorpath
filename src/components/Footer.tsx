import Link from "next/link";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import { MessageCircle, Mail, Globe, Star, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram, FaTiktok, FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa6";
import { CONTACT, GOOGLE_BUSINESS_URL, SOCIAL_PROFILES, TRIAL, TRUSTPILOT } from "@/lib/academyFacts";
import { PRIORITY_MARKETS } from "@/lib/geoSeo";
import { getBuildLabel } from "@/lib/siteVersion";
import WhatsAppLink from "@/components/WhatsAppLink";

const courses = [
  { href: "/courses/noorani-qaida-online", label: "Noorani Qaida Online" },
  { href: "/nazra-quran-online", label: "Nazra Quran Reading" },
  { href: "/learn-tajweed-online", label: "Tajweed Classes Online" },
  { href: "/hifz-quran-online", label: "Hifz Program" },
  { href: "/online-quran-classes-for-kids", label: "Kids Quran Classes" },
  { href: "/online-madrasah", label: "Online Madrasah for Kids" },
  { href: "/online-quran-classes-for-adults", label: "Adult Quran Classes" },
  { href: "/online-quran-for-beginners", label: "Quran for Beginners" },
  { href: "/female-quran-teacher-online", label: "Female Quran Teacher" },
  { href: "/online-quran-classes-in-urdu", label: "Quran Classes in Urdu" },
  { href: "/one-on-one-quran-classes", label: "1-to-1 Quran Classes" },
  { href: "/learn-quran-as-a-revert", label: "New Muslims & Reverts" },
  { href: "/special-needs-quran-classes", label: "Autism & ADHD Quran Classes" },
  { href: "/courses/arabic-language-online", label: "Arabic Language" },
  { href: "/courses/islamic-studies-online", label: "Islamic Studies" },
];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/founder", label: "Founder & CEO" },
  { href: "/author", label: "Editorial Team & Authors" },
  { href: "/our-tutors", label: "Our Tutors" },
  { href: "/pricing", label: "Pricing & Plans" },
  { href: "/safeguarding", label: "Safeguarding" },
  { href: "/contact", label: "Contact" },
  { href: "/locations", label: "All Locations" },
  { href: "/blog", label: "Blog & Articles" },
  { href: "/tools", label: "🧮 Islamic Tools Hub" },
];

const quickLinks = [
  { href: "/holy-quran", label: "📖 Holy Quran" },
  { href: "/noorani-qaida", label: "Interactive Noorani Qaida" },
  { href: "/tools/hifz-calculator", label: "📖 Hifz Planner" },
  { href: "/tools/zakat-calculator", label: "🕌 Zakat Calculator" },
  { href: "/tools/hijri-date-converter", label: "📅 Hijri Converter" },
  { href: "/tools/tasbeeh-counter", label: "📿 Digital Tasbeeh" },
  { href: "/tools/tajweed-quiz", label: "Tajweed Quiz" },
];

const priorityCountries = [
  { href: "/locations/online-quran-classes-uk", label: "🇬🇧 United Kingdom" },
  { href: "/locations/online-quran-classes-usa", label: "🇺🇸 United States" },
  { href: "/locations/online-quran-classes-canada", label: "🇨🇦 Canada" },
  { href: "/locations/online-quran-classes-australia", label: "🇦🇺 Australia" },
  { href: "/locations/online-quran-classes-uae", label: "🇦🇪 UAE" },
  { href: "/locations/online-quran-classes-saudi-arabia", label: "🇸🇦 Saudi Arabia" },
];

// Only indexable city pages are linked sitewide (recovery phase 2d). Noindex city pages are
// reached through their country hub instead; scripts/tests/recovery-urls-test.mjs checks this.
const popularCities = [
  { href: "/online-quran-classes/london", label: "🇬🇧 London" },
  { href: "/online-quran-classes/birmingham", label: "🇬🇧 Birmingham" },
  { href: "/online-quran-classes/glasgow", label: "🇬🇧 Glasgow" },
  { href: "/online-quran-classes/los-angeles", label: "🇺🇸 Los Angeles" },
  { href: "/online-quran-classes/mumbai", label: "🇮🇳 Mumbai" },
];

export default function Footer() {
  return (
    <>
      {/* Quick links bar */}
      <section
        style={{
          background: "var(--ivory)",
          padding: "48px 0 36px",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-wrap gap-3 mb-4 justify-center">
            {quickLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  background: "rgba(10,110,79,.08)",
                  border: "1px solid rgba(10,110,79,.2)",
                  borderRadius: "50px",
                  padding: "7px 16px",
                  fontSize: ".8rem",
                  color: "var(--emerald)",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/free-quran-classes-online"
              style={{
                background: "var(--gold)",
                borderRadius: "50px",
                padding: "7px 16px",
                fontSize: ".8rem",
                color: "var(--charcoal)",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              {TRIAL.classes} Free Trial Sessions
            </Link>
          </div>
          <nav aria-label="Priority country locations" className="flex flex-wrap gap-3 justify-center mb-3">
            <Link href="/locations" style={{ color: "var(--emerald)", fontWeight: 700, fontSize: ".8rem" }}>
              All locations
            </Link>
            {priorityCountries.map((country) => (
              <Link key={country.href} href={country.href} style={{ color: "var(--muted)", fontWeight: 600, fontSize: ".8rem" }}>
                {country.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Popular city Quran classes" className="flex flex-wrap gap-x-4 gap-y-2 justify-center pt-3 border-t border-[rgba(10,110,79,.1)]">
            <span style={{ color: "var(--emerald)", fontWeight: 700, fontSize: ".78rem" }}>
              Popular City Classes:
            </span>
            {popularCities.map((city) => (
              <Link key={city.href} href={city.href} style={{ color: "var(--charcoal)", fontWeight: 500, fontSize: ".78rem", textDecoration: "none" }}>
                {city.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <footer className="site-footer">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand */}
            <div>
              <div className="footer-brand">
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "#fff",
                  }}
                >
                  Noor<span style={{ color: "var(--gold)" }}>Path</span>{" "}
                  <span
                    style={{
                      color: "rgba(255,255,255,.5)",
                      fontSize: ".75rem",
                      verticalAlign: "middle",
                    }}
                  >
                    Academy
                  </span>
                </div>
              </div>
              <p className="footer-desc">
                Official site: www.noorpath.online. Founder-led online Quran
                education for children, adults and families — live one-to-one
                lessons with timezone-based tutor matching. Online only; no campus.
              </p>
              <div className="flex gap-2 flex-wrap items-center">
                <WhatsAppLink
                  href="https://wa.me/923124877906"
                  className="social-btn"
                  aria-label="WhatsApp NoorPath"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp size={15} />
                </WhatsAppLink>
                <Link
                  href={SOCIAL_PROFILES.facebook}
                  className="social-btn"
                  aria-label="NoorPath on Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaFacebookF size={15} />
                </Link>
                <Link
                  href={SOCIAL_PROFILES.instagram}
                  className="social-btn"
                  aria-label="NoorPath on Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaInstagram size={15} />
                </Link>
                <Link
                  href={SOCIAL_PROFILES.tiktok}
                  className="social-btn"
                  aria-label="NoorPath on TikTok"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaTiktok size={15} />
                </Link>
                <Link
                  href={SOCIAL_PROFILES.youtube}
                  className="social-btn"
                  aria-label="NoorPath on YouTube"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaYoutube size={15} />
                </Link>
                <Link
                  href={SOCIAL_PROFILES.linkedin}
                  className="social-btn"
                  aria-label="NoorPath on LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedinIn size={15} />
                </Link>
              </div>
              {/* Email + website + Trustpilot on one row */}
              <div
                style={{
                  marginTop: 10,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <Link
                  href="mailto:info@noorpath.online"
                  className="social-btn"
                  aria-label="Email NoorPath"
                >
                  <Mail size={15} />
                </Link>
                <Link
                  href="https://www.noorpath.online"
                  className="social-btn"
                  aria-label="NoorPath Website"
                >
                  <Globe size={15} />
                </Link>
                <Link
                  href={TRUSTPILOT.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Review us on Trustpilot — NoorPath Academy"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    background: "rgba(0,182,122,.15)",
                    border: "1px solid rgba(0,182,122,.35)",
                    borderRadius: 8,
                    padding: "6px 12px",
                    color: "#00b67a",
                    fontSize: ".78rem",
                    fontWeight: 700,
                    textDecoration: "none",
                    minHeight: 44,
                  }}
                >
                  <Star size={14} fill="#00b67a" stroke="#00b67a" />
                  Review us on Trustpilot
                </Link>
                <Link
                  href={GOOGLE_BUSINESS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View on Google — NoorPath Academy"
                  style={{ color: "rgba(255,255,255,.72)", fontSize: ".78rem" }}
                >
                  View on Google
                </Link>
              </div>
            </div>

            {/* Courses */}
            <div>
              <div className="footer-heading">Courses</div>
              <ul className="footer-links">
                {courses.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <div className="footer-heading">Company</div>
              <ul className="footer-links">
                {company.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <div className="footer-heading">Contact Us</div>
              <ul className="footer-links">
                {CONTACT.usaLineActive && (
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <Phone size={14} style={{ flexShrink: 0, marginTop: 4, opacity: 0.8, color: "var(--gold)" }} />
                  <div>
                    <div style={{ fontSize: ".72rem", color: "rgba(255,255,255,.55)", textTransform: "uppercase", letterSpacing: ".5px" }}>
                      🇺🇸 🇨🇦 USA &amp; Canada Line
                    </div>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginTop: 2 }}>
                      <a href={CONTACT.usaCallUrl} style={{ textDecoration: "none", color: "inherit", fontWeight: 600 }}>
                        {CONTACT.usaPhoneDisplay}
                      </a>
                      <a
                        href={CONTACT.usaSmsUrl}
                        style={{
                          background: "rgba(201,146,42,.2)",
                          border: "1px solid rgba(201,146,42,.4)",
                          borderRadius: 4,
                          padding: "1px 6px",
                          fontSize: ".68rem",
                          color: "var(--gold)",
                          fontWeight: 700,
                          textDecoration: "none",
                        }}
                        title="Send SMS / Text Message directly"
                      >
                        Text / SMS
                      </a>
                    </div>
                  </div>
                </li>
                )}
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <MessageCircle size={14} style={{ flexShrink: 0, opacity: 0.7, color: "#25D366" }} />
                  <WhatsAppLink
                    href={CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp: {CONTACT.phoneDisplay}
                  </WhatsAppLink>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Mail size={14} style={{ flexShrink: 0, opacity: 0.7 }} />
                  <Link href={`mailto:${CONTACT.email}`}>{CONTACT.email}</Link>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FaFacebookF size={14} style={{ flexShrink: 0, opacity: 0.7 }} />
                  <Link
                    href={SOCIAL_PROFILES.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NoorPath Academy
                  </Link>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FaInstagram size={14} style={{ flexShrink: 0, opacity: 0.7 }} />
                  <Link
                    href={SOCIAL_PROFILES.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @noorpath.online
                  </Link>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FaTiktok size={14} style={{ flexShrink: 0, opacity: 0.7 }} />
                  <Link
                    href={SOCIAL_PROFILES.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @noorpathacademy
                  </Link>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FaYoutube size={14} style={{ flexShrink: 0, opacity: 0.7 }} />
                  <Link
                    href={SOCIAL_PROFILES.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @NoorPath.Online
                  </Link>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FaLinkedinIn size={14} style={{ flexShrink: 0, opacity: 0.7 }} />
                  <Link
                    href={SOCIAL_PROFILES.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NoorPath on LinkedIn
                  </Link>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Globe size={14} style={{ flexShrink: 0, opacity: 0.7 }} />
                  <Link href="https://www.noorpath.online">www.noorpath.online</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div>© 2026 NoorPath Academy. All rights reserved.</div>
              <div style={{ fontSize: ".78rem", color: "rgba(255,255,255,.55)", lineHeight: 1.5 }}>
                Official NoorPath Academy — www.noorpath.online only. We are not affiliated with noor-path.com, noorpathquranacademy.com, noorpathacademy.com or noorpath.net.
              </div>
              <div style={{ fontSize: ".72rem", color: "rgba(255,255,255,.45)", fontFamily: "monospace" }}>
                Deploy {getBuildLabel()}
              </div>
            </div>
            <nav aria-label="Legal links" className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/contact">Contact</Link>
              <Link href="/safeguarding">Safeguarding</Link>
              <Link href="/editorial-policy">Editorial Policy</Link>
              <Link href="/accessibility-statement">Accessibility</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <CookieSettingsLink />
              <Link href="/terms-of-service">Terms of Service</Link>
              <Link href="/refund-policy">Refund Policy</Link>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
