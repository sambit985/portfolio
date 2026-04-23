import React from "react";
import { Briefcase, MapPin } from "lucide-react";
import { experience } from "../../mock/mock";
import useReveal from "../../hooks/useReveal";

const Experience = () => {
  const ref = useReveal();
  return (
    <section id="experience" className="relative py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div ref={ref} className="reveal text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-sky-600 font-semibold">
            — Experience
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900">
            A timeline of recent work.
          </h2>
        </div>

        <div className="relative pl-8 sm:pl-0">
          {/* vertical line */}
          <div className="absolute left-3 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sky-200 via-sky-300 to-transparent" />

          <div className="space-y-12">
            {experience.map((job, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={job.company}
                  className={`relative grid sm:grid-cols-2 gap-6 ${isLeft ? "" : ""}`}
                >
                  {/* dot */}
                  <span className="absolute left-3 sm:left-1/2 top-6 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-sky-500 ring-4 ring-sky-100 pulse-dot" />

                  {/* card */}
                  <div
                    className={`tilt-card bg-white rounded-2xl border border-sky-100 shadow-sm p-6 ${
                      isLeft
                        ? "sm:col-start-1 sm:pr-10"
                        : "sm:col-start-2 sm:pl-10"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-sky-600 mb-2">
                      <Briefcase className="h-3.5 w-3.5" />
                      {job.period}
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {job.role}
                    </h3>
                    <div className="text-sm text-slate-500 flex items-center gap-3 mt-1">
                      <span className="font-semibold text-slate-700">{job.company}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</span>
                    </div>
                    <ul className="mt-4 space-y-2 text-slate-600 text-sm list-disc pl-4 marker:text-sky-400">
                      {job.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.tags.map((t) => (
                        <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

