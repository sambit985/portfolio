import React, { useState } from "react";
import { ExternalLink, Sparkles } from "lucide-react";
import { projects } from "../../mock/mock";
import useReveal from "../../hooks/useReveal";

const filters = ["All", "SaaS Platform", "Industrial Safety", "Mobile App", "E-commerce Platform"];

const Projects = () => {
  const ref = useReveal();
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="relative py-28 bg-gradient-to-b from-sky-50/60 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-sky-600 font-semibold">
              — Selected work
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900">
              Projects I&rsquo;m proud of.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  active === f
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-300"
                    : "bg-white text-slate-600 border border-sky-100 hover:border-sky-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="tilt-card group rounded-3xl overflow-hidden bg-white border border-sky-100 shadow-sm"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
                {p.featured && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-amber-400 text-amber-950 text-xs font-semibold px-3 py-1">
                    <Sparkles className="h-3 w-3" /> Featured
                  </span>
                )}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <div className="text-xs uppercase tracking-wider opacity-80">{p.category}</div>
                    <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                  </div>
                  <a
                    href={p.link}
                    className="h-10 w-10 grid place-items-center rounded-full bg-white text-slate-900 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-600 text-sm leading-relaxed">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
