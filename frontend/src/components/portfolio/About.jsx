import React from "react";
import { Check } from "lucide-react";
import { about, personalInfo } from "../../mock/mock";
import useReveal from "../../hooks/useReveal";

const About = () => {
  const ref = useReveal();
  return (
    <section id="about" className="relative py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="reveal grid lg:grid-cols-12 gap-12 items-center">
          {/* Image side */}
          <div className="lg:col-span-5 relative">
            <div className="relative tilt-card rounded-3xl overflow-hidden shadow-2xl shadow-sky-200">
              <img
                src={personalInfo.workspaceImage}
                alt="Workspace"
                className="w-full h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-900/30 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 glass rounded-2xl p-5 shadow-xl max-w-[220px]">
              <div className="flex -space-x-2 mb-3">
                {["#38bdf8", "#fb7185", "#fbbf24"].map((c, i) => (
                  <span
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-white"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trusted by 25+ teams across fintech, health & dev tools.
              </p>
            </div>
          </div>

          {/* Copy side */}
          <div className="lg:col-span-7">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-sky-600 font-semibold mb-4">
              — About me
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">
              {about.headline}
            </h2>

            <div className="mt-6 space-y-4 text-slate-600 text-lg leading-relaxed">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {about.traits.map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white border border-sky-100"
                >
                  <span className="h-7 w-7 grid place-items-center rounded-lg bg-sky-100 text-sky-600">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-slate-800 font-medium">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


