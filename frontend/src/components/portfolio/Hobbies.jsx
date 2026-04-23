import React from "react";
import * as Icons from "lucide-react";
import { hobbies, testimonials } from "../../mock/mock";
import useReveal from "../../hooks/useReveal";
import { Quote } from "lucide-react";

const Hobbies = () => {
  const ref = useReveal();
  const ref2 = useReveal();
  return (
    <section className="relative py-28 bg-gradient-to-b from-white via-sky-50/50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hobbies */}
        <div ref={ref} className="reveal">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-sky-600 font-semibold">
              — Beyond code
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900">
              Hobbies & interests.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {hobbies.map((h, i) => {
              const Icon = Icons[h.icon] || Icons.Heart;
              const colors = [
                "from-sky-400 to-sky-600 shadow-sky-200",
                "from-rose-400 to-rose-500 shadow-rose-200",
                "from-amber-400 to-amber-500 shadow-amber-200",
                "from-emerald-400 to-emerald-600 shadow-emerald-200",
                "from-violet-400 to-violet-600 shadow-violet-200",
                "from-cyan-400 to-cyan-600 shadow-cyan-200",
              ];
              return (
                <div
                  key={h.name}
                  className="tilt-card group p-6 rounded-2xl bg-white border border-sky-100 flex items-center gap-4"
                >
                  <div className={`h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br ${colors[i % colors.length]} grid place-items-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-slate-900">{h.name}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">{h.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div ref={ref2} className="reveal mt-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-sky-600 font-semibold">
              — Kind words
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900">
              What colleagues say.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <figure key={t.name} className="tilt-card relative p-7 rounded-2xl bg-white border border-sky-100">
                <Quote className="absolute -top-3 -left-3 h-10 w-10 text-sky-200" />
                <blockquote className="text-slate-700 leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 grid place-items-center text-white font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hobbies;
