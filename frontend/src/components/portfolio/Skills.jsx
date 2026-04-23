import React from "react";
import { skills } from "../../mock/mock";
import useReveal from "../../hooks/useReveal";

const accentMap = {
  sky: {
    bar: "from-sky-400 to-sky-600",
    chip: "bg-sky-50 text-sky-700 border-sky-200",
    dot: "bg-sky-500",
  },
  rose: {
    bar: "from-rose-400 to-rose-500",
    chip: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
  },
  amber: {
    bar: "from-amber-400 to-amber-500",
    chip: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
};

const Skills = () => {
  const ref = useReveal();
  return (
    <section id="skills" className="relative py-28 bg-gradient-to-b from-white to-sky-50/60">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-sky-600 font-semibold">
            — Skills & Tools
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900">
            A modern, pragmatic toolkit.
          </h2>
          <p className="mt-4 text-slate-600">
            The technologies I reach for when shipping fast and keeping things maintainable.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((group) => {
            const a = accentMap[group.accent];
            return (
              <div
                key={group.category}
                className="tilt-card bg-white rounded-3xl p-7 border border-sky-100 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className={`h-2.5 w-2.5 rounded-full ${a.dot}`} />
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {group.category}
                  </h3>
                </div>
                <div className="space-y-4">
                  {group.items.map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-slate-800">{item.name}</span>
                        <span className="text-slate-500">{item.level}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${a.bar}`}
                          style={{ width: `${item.level}%`, transition: "width 1.2s ease" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.items.slice(0, 3).map((i) => (
                    <span
                      key={i.name}
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border ${a.chip}`}
                    >
                      {i.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;


