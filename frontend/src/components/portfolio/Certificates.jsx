import React from "react";
import { Award, BadgeCheck } from "lucide-react";
import { certificates, services } from "../../mock/mock";
import * as Icons from "lucide-react";
import useReveal from "../../hooks/useReveal";

const Certificates = () => {
  const ref = useReveal();
  const ref2 = useReveal();
  return (
    <section id="certificates" className="relative py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Services */}
        <div ref={ref} className="reveal mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-sky-600 font-semibold">
              — What I do
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900">
              Services I offer.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => {
              const Icon = Icons[s.icon] || Icons.Sparkles;
              return (
                <div
                  key={s.title}
                  className="tilt-card group rounded-2xl p-6 bg-white border border-sky-100 hover:border-sky-300 transition-colors"
                >
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 grid place-items-center text-white shadow-lg shadow-sky-200 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certificates */}
        <div ref={ref2} className="reveal">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-sky-600 font-semibold">
              — Certificates
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900">
              Credentials & certifications.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {certificates.map((c) => (
              <div
                key={c.id}
                className="tilt-card flex items-start gap-4 p-6 rounded-2xl bg-white border border-sky-100"
              >
                <div className="h-12 w-12 shrink-0 rounded-xl bg-amber-50 border border-amber-200 grid place-items-center text-amber-600">
                  <Award className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                    {c.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                    <span>{c.issuer}</span>
                    <span className="h-1 w-1 rounded-full bg-slate-300" />
                    <span>{c.year}</span>
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-1">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verified · {c.id}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
