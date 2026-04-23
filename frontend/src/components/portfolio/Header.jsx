import React, { useEffect, useState } from "react";
import { Menu, X, Download, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { personalInfo } from "../../mock/mock";
import { toast } from "sonner";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleResume = () => {
    toast.success("Resume download started", {
      description: `${personalInfo.name}_Resume.pdf`,
    });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-sky-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2 font-display font-bold text-xl text-slate-900"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-lg shadow-sky-300/40">
            <Sparkles className="h-4 w-4" />
          </span>
          <span>
            {personalInfo.firstName}
            <span className="text-sky-500">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-under text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden sm:inline-flex btn-glow bg-slate-900 hover:bg-slate-800 text-white rounded-full px-5"
          >
            <a
              href={personalInfo.resumeUrl}
              download={`${personalInfo.name}_Resume.pdf`}
              onClick={handleResume}
            >
              <Download className="h-4 w-4 mr-2" />
              Resume
            </a>
          </Button>
          <button
            className="md:hidden h-10 w-10 grid place-items-center rounded-xl bg-white border border-sky-100"
            onClick={() => setOpen(!open)}
            aria-label="menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-6 pb-6 pt-2">
          <div className="glass rounded-2xl p-4 flex flex-col gap-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 px-3 rounded-lg text-slate-700 hover:bg-sky-50"
              >
                {l.label}
              </a>
            ))}
            <Button
              asChild
              className="mt-2 bg-slate-900 hover:bg-slate-800 text-white rounded-full"
            >
              <a
                href={personalInfo.resumeUrl}
                download={`${personalInfo.name}_Resume.pdf`}
                onClick={handleResume}
              >
                <Download className="h-4 w-4 mr-2" />
                Download Resume
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;


