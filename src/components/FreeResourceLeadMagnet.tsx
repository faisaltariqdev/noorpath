import { Download, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function FreeResourceLeadMagnet() {
  return (
    <section
      className="free-lead-magnet-section my-12"
      aria-labelledby="lead-magnet-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4">
        <div
          className="rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-xl"
          style={{
            background: "linear-gradient(135deg, #094d36 0%, #0a6e4f 55%, #053b28 100%)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          {/* Subtle background glow */}
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none opacity-20"
            style={{
              background: "radial-gradient(circle, #f59e0b 0%, transparent 70%)",
              transform: "translate(30%, -30%)",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 border border-white/15">
                <Sparkles size={13} />
                Free Gift For Muslim Parents
              </div>
              <h2
                id="lead-magnet-heading"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
                  fontWeight: 700,
                  color: "#ffffff",
                  lineHeight: 1.25,
                  marginBottom: 12,
                }}
              >
                Free Noorani Qaida Worksheets to Print at Home
              </h2>
              <p
                style={{
                  color: "rgba(255, 255, 255, 0.85)",
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                  marginBottom: 20,
                  maxWidth: "680px",
                }}
              >
                Practise Arabic letters, short vowels, Madd and Tanween with free sheets. Print them, or save them as a PDF from your browser.
              </p>

              {/* Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-sm text-white/90">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Arabic letters and short vowels</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Madd and Tanween practice</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>A writing line beside every example</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Free, with no sign-up</span>
                </div>
              </div>
            </div>

            {/* Right Action */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 w-full max-w-[340px] text-center">
                <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-900 mx-auto flex items-center justify-center mb-4 shadow-lg">
                  <Download size={26} />
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  Start with any sheet
                </h3>
                <p className="text-xs text-white/75 mb-5">
                  Open a worksheet and choose &quot;Print / Save as PDF&quot;.
                </p>

                <Link
                  href="/noorani-qaida/worksheets/harakat-worksheet"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-xl font-bold text-slate-900 transition-all transform hover:scale-105"
                  style={{
                    background: "#fbbf24",
                    boxShadow: "0 4px 15px rgba(251, 191, 36, 0.3)",
                  }}
                >
                  <span>See the free worksheets</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
