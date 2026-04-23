import React, { useEffect, useRef } from "react";
import { ArrowDown, Github, Linkedin, Twitter, MapPin, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { personalInfo } from "../../mock/mock";

const Hero = () => {
  const orbRef = useRef(null);

  // subtle parallax on mouse move for the 3D orbs
  useEffect(() => {
    const onMove = (e) => {
      if (!orbRef.current) return;
      const { innerWidth: w, innerHeight: h } = window;
      const x = (e.clientX / w - 0.5) * 30;
      const y = (e.clientY / h - 0.5) * 30;
      orbRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 overflow-hidden"
    >
      {/* animated background orbs */}
      <div
        ref={orbRef}
        className="absolute inset-0 pointer-events-none transition-transform duration-300 ease-out"
      >
        <div className="absolute -top-20 -left-20 w-[520px] h-[520px] rounded-full bg-sky-300/40 blur-3xl animate-blob" />
        <div className="absolute top-40 -right-24 w-[460px] h-[460px] rounded-full bg-rose-200/50 blur-3xl animate-blob"
          style={{ animationDelay: "3s" }}
        />
        <div className="absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-amber-200/50 blur-3xl animate-blob"
          style={{ animationDelay: "6s" }}
        />
      </div>

      {/* grid bg */}
      <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/60 backdrop-blur px-4 py-1.5 text-sm text-sky-700 mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            {personalInfo.availability}
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-slate-900">
            Hi, I&rsquo;m {personalInfo.firstName}—<br />
            <span className="text-shine">{personalInfo.title}</span>
          </h1>

          <p className="mt-8 text-lg lg:text-xl text-slate-600 max-w-2xl">
            {personalInfo.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              asChild
              className="btn-glow rounded-full px-7 h-12 bg-sky-500 hover:bg-sky-600 text-white text-base"
            >
              <a href="#projects">
                <Sparkles className="h-4 w-4 mr-2" />
                View my work
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full h-12 px-7 border-slate-300 text-slate-800 hover:bg-slate-50"
            >
              <a href="#contact">Let&rsquo;s talk →</a>
            </Button>
          </div>

          <div className="mt-16 flex items-center gap-6 text-slate-500">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-sky-500" />
              {personalInfo.location}
            </div>
            <span className="h-4 w-px bg-slate-300" />
            <div className="flex items-center gap-4">
              <a href={personalInfo.socials.github} target="_blank" rel="noreferrer"
                className="hover:text-sky-600 transition-colors"><Github className="h-5 w-5" /></a>
              <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer"
                className="hover:text-sky-600 transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href={personalInfo.socials.twitter} target="_blank" rel="noreferrer"
                className="hover:text-sky-600 transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          {/* stats */}
          <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
            {personalInfo.stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4">
                <div className="text-2xl font-bold text-slate-900 font-display">{s.value}</div>
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 3D-ish visual */}
        <div className="lg:col-span-5 relative h-[500px] hidden lg:block">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[380px] h-[380px]">
              {/* Concentric rings */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-sky-300/60 float-slow" />
              <div className="absolute inset-8 rounded-full border border-sky-400/40 float-med"
                style={{ animationDelay: "1s" }}
              />
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-sky-400 via-sky-500 to-sky-700 shadow-[0_30px_80px_-20px_rgba(14,165,233,0.6)] float-slow">
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-sky-200 to-white/20 opacity-40" />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-6 glass rounded-2xl px-4 py-3 shadow-lg float-fast">
                <div className="text-xs text-slate-500">Writing</div>
                <div className="font-semibold text-slate-900">Node + TS</div>
              </div>
              <div className="absolute top-6 -right-10 glass rounded-2xl px-4 py-3 shadow-lg float-med" style={{ animationDelay: "2s" }}>
                <div className="text-xs text-slate-500">Deploying</div>
                <div className="font-semibold text-slate-900">on AWS</div>
              </div>
              <div className="absolute bottom-4 -left-10 glass rounded-2xl px-4 py-3 shadow-lg float-fast" style={{ animationDelay: "1.5s" }}>
                <div className="text-xs text-slate-500">Designing</div>
                <div className="font-semibold text-slate-900">in Figma</div>
              </div>
              <div className="absolute -bottom-2 right-0 glass rounded-2xl px-4 py-3 shadow-lg float-slow" style={{ animationDelay: "3s" }}>
                <div className="text-xs text-slate-500">Shipping</div>
                <div className="font-semibold text-slate-900">20+ apps</div>
              </div>

              {/* Tiny orbiting dots */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: "22s" }}>
                <span className="absolute top-0 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-rose-400 shadow-lg shadow-rose-200" />
              </div>
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: "30s", animationDirection: "reverse" }}>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-amber-400 shadow-lg shadow-amber-200" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        className="absolute left-1/2 -translate-x-1/2 bottom-8 flex flex-col items-center text-sky-600 text-xs font-medium"
      >
        <span className="mb-2 tracking-widest uppercase">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
};

export default Hero;


