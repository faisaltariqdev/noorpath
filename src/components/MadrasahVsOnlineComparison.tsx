import React from "react";
import Link from "next/link";
import { Check, X, Sparkles, Clock, ShieldCheck, HeartHandshake, Car, Users, Calendar } from "lucide-react";
import { TRIAL } from "@/lib/academyFacts";

/** Short version for the home page. The class and pricing pages keep the full table. */
const compactRows = [
  { metric: "Attention", local: "Shared with the class", online: "One tutor, one learner" },
  { metric: "Travel", local: "To class and back", online: "None, learn at home" },
  { metric: "Lesson times", local: "Set for the whole group", online: "Set around your family" },
  { metric: "Female tutor", local: "Depends on the class", online: "On request" },
  { metric: "Meeting friends", local: "Yes, in person", online: "No, lessons are private" },
];

export default function MadrasahVsOnlineComparison({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section className="madrasah-vs-online-section" aria-labelledby="comparison-heading">
        <div className="max-w-[820px] mx-auto px-4">
          <h2 id="comparison-heading" className="section-title" style={{ textAlign: "center" }}>
            Local Mosque Madrasah vs. <em className="accent">NoorPath 1-on-1 Online</em>
          </h2>
          <table className="home-compare">
            <thead>
              <tr>
                <td />
                <th scope="col">Mosque or madrasah</th>
                <th scope="col">NoorPath online</th>
              </tr>
            </thead>
            <tbody>
              {compactRows.map((row) => (
                <tr key={row.metric}>
                  <th scope="row">{row.metric}</th>
                  <td>{row.local}</td>
                  <td>{row.online}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ textAlign: "center", color: "var(--muted)", fontSize: ".9rem", marginTop: 16 }}>
            <Link href="/online-quran-classes" style={{ color: "var(--emerald)", fontWeight: 700 }}>See the full comparison</Link>
          </p>
        </div>
      </section>
    );
  }

  const comparisonRows = [
    {
      metric: "1-on-1 Dedicated Attention",
      icon: Users,
      localMadrasah: "Teacher attention is shared across the whole class",
      noorpathOnline: "Private one-to-one: the whole lesson is focused on your child",
      localPositive: false,
      onlinePositive: true,
    },
    {
      metric: "Daily Travel & Commute Time",
      icon: Car,
      localMadrasah: "Travel time to and from class, in all weather",
      noorpathOnline: "No commute: join the lesson from home",
      localPositive: false,
      onlinePositive: true,
    },
    {
      metric: "Parent Supervision & Peace of Mind",
      icon: ShieldCheck,
      localMadrasah: "Parents usually wait outside or return at pick-up time",
      noorpathOnline: "Parents can stay beside or near their child during the lesson",
      localPositive: false,
      onlinePositive: true,
    },
    {
      metric: "Female Tutors for Girls & Sisters",
      icon: HeartHandshake,
      localMadrasah: "Depends on which teachers the local class has",
      noorpathOnline: "Female Quran tutors available on request, subject to schedule",
      localPositive: false,
      onlinePositive: true,
    },
    {
      metric: "Flexible Scheduling & Rescheduling",
      icon: Calendar,
      localMadrasah: "Fixed class timetable for the whole group",
      noorpathOnline: "Times arranged around your family; classes can be moved with 24 hours' notice",
      localPositive: false,
      onlinePositive: true,
    },
    {
      metric: "Progress Tracking & Reports",
      icon: Clock,
      localMadrasah: "Feedback depends on the class and teacher",
      noorpathOnline: "Parent portal for enrolled families with homework and attendance",
      localPositive: false,
      onlinePositive: true,
    },
  ];

  return (
    <section
      className="madrasah-vs-online-section my-12"
      aria-labelledby="comparison-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="text-center max-w-[820px] mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles size={13} className="text-amber-500" />
            Decision Guide for Parents
          </div>
          <h2
            id="comparison-heading"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.7rem, 4vw, 2.3rem)",
              color: "var(--charcoal)",
              fontWeight: 700,
              lineHeight: 1.25,
              marginBottom: 12,
            }}
          >
            Local Mosque Madrasah vs. <span style={{ color: "var(--emerald)" }}>NoorPath 1-on-1 Online</span>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "1rem", lineHeight: 1.6 }}>
            How private live lessons at home compare with a traditional weekend class, so you can choose what suits your child.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white mb-8">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70">
                <th className="py-4 px-5 text-sm font-bold text-slate-700 w-1/3">
                  Key Learning Factor
                </th>
                <th className="py-4 px-5 text-sm font-bold text-slate-500 w-1/3 border-l border-slate-200 bg-slate-100/50">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                    Traditional Mosque / Madrasah
                  </div>
                </th>
                <th className="py-4 px-5 text-sm font-bold text-emerald-800 w-1/3 border-l border-emerald-100 bg-emerald-50/60">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
                    NoorPath 1-on-1 Live Online
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {comparisonRows.map((row, idx) => {
                const IconComponent = row.icon;
                return (
                  <tr key={idx} className="hover:bg-slate-50/40 transition-colors">
                    <td className="py-4 px-5 font-semibold text-slate-800">
                      <div className="flex items-center gap-2.5">
                        <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700">
                          <IconComponent size={16} />
                        </span>
                        <span>{row.metric}</span>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-slate-600 border-l border-slate-100 bg-slate-50/20">
                      <div className="flex items-start gap-2">
                        <X size={16} className="text-red-500 shrink-0 mt-0.5" />
                        <span>{row.localMadrasah}</span>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-slate-800 font-medium border-l border-emerald-100/60 bg-emerald-50/15">
                      <div className="flex items-start gap-2">
                        <Check size={16} className="text-emerald-600 font-bold shrink-0 mt-0.5" />
                        <span className="text-emerald-950">{row.noorpathOnline}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Cost & Travel Time Savings Calculator Banner */}
        <div
          className="p-6 md:p-8 rounded-2xl border"
          style={{
            background: "linear-gradient(135deg, rgba(10, 110, 79, 0.05) 0%, rgba(212, 160, 23, 0.08) 100%)",
            borderColor: "rgba(10, 110, 79, 0.2)",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.25rem",
                  color: "var(--charcoal)",
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                💡 No School Run: Lessons Happen at Home
              </h3>
              <p style={{ color: "var(--slate)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                There is no drive to a weekend class and no waiting outside. Your child learns one-to-one with a live
                tutor from home, at a time arranged around your family&apos;s week. Current plans are on the{" "}
                <Link href="/pricing" style={{ color: "var(--emerald)", fontWeight: 700 }}>pricing page</Link>.
              </p>
            </div>
            <div className="text-center md:text-right">
              <Link
                href="/free-quran-classes-online"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white shadow-md transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, var(--emerald) 0%, #0d7f5c 100%)",
                  boxShadow: "0 4px 14px rgba(10, 110, 79, 0.3)",
                }}
              >
                <span>Book {TRIAL.classes} Free Trial Sessions</span>
                <span className="text-amber-300">→</span>
              </Link>
              <div className="text-xs text-slate-500 mt-2">
                No credit card • Free evaluation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
