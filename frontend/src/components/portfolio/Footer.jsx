import React from "react";
import { Github, Linkedin, Twitter, Heart, ArrowUp, Sparkles } from "lucide-react";
import { personalInfo } from "../../mock/mock";

const Footer = () => {
  return (
    <footer className="relative bg-slate-900 text-slate-300 pt-20 pb-8 overflow-hidden">
      {/* marquee accent */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden border-b border-white/10">
        <div className="animate-marquee flex whitespace-nowrap py-3 text-sky-300/80 text-sm font-display tracking-wider">
          {Array(6).fill(0).map((_, i) => (
            <span key={i} className="flex items-center gap-6 mx-6">
              Available for freelance <Sparkles className="h-4 w-4" />
              Let&rsquo;s ship something great <Sparkles className="h-4 w-4" />
              Full stack engineer <Sparkles className="h-4 w-4" />
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-10 w-10 grid place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-display font-bold text-2xl text-white">
                {personalInfo.firstName}<span className="text-sky-400">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              {personalInfo.title} based in {personalInfo.location}. Currently {personalInfo.availability.toLowerCase()}.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Navigate</h4>
            <ul className="space-y-2 text-sm">
              {[
                ["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"],
                ["Projects", "#projects"], ["Certificates", "#certificates"], ["Contact", "#contact"],
              ].map(([l, h]) => (
                <li key={h}>
                  <a href={h} className="hover:text-sky-300 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Let&rsquo;s connect</h4>
            <p className="text-sm text-slate-400 mb-4">
              {personalInfo.email}
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: Github, href: personalInfo.socials.github },
                { Icon: Linkedin, href: personalInfo.socials.linkedin },
                { Icon: Twitter, href: personalInfo.socials.twitter },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer"
                  className="h-10 w-10 grid place-items-center rounded-xl bg-white/5 border border-white/10 hover:bg-sky-500 hover:border-sky-500 transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p className="flex items-center gap-1.5">
            © {new Date().getFullYear()} {personalInfo.name}
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sky-300 hover:text-sky-200 transition-colors"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

