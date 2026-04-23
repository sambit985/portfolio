import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { personalInfo } from "../../mock/mock";
import { toast } from "sonner";
import useReveal from "../../hooks/useReveal";

const Contact = () => {
  const ref = useReveal();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email and message.");
      return;
    }
    setSending(true);
    try{
      //call api to send email
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if(response.ok){
        toast.success(data.message);
        setForm({ name: "", email: "", subject: "", message: "" });
      }else{
        toast.error(data.message);
      }
    }catch(error){
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 right-0 w-[420px] h-[420px] rounded-full bg-sky-200/40 blur-3xl animate-blob" />
      <div className="absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full bg-rose-200/40 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.3em] text-sky-600 font-semibold">
            — Get in touch
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900">
            Let&rsquo;s build something together.
          </h2>
          <p className="mt-4 text-slate-600">
            I&rsquo;m available for freelance projects, full-time roles and friendly coffee chats.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            {[
              { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
              { icon: MapPin, label: "Location", value: personalInfo.location, href: "#" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="tilt-card flex items-center gap-4 p-5 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition-colors"
              >
                <span className="h-12 w-12 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 grid place-items-center text-white shadow-lg shadow-sky-200">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs text-slate-500">{c.label}</div>
                  <div className="font-semibold text-slate-900">{c.value}</div>
                </div>
              </a>
            ))}

            <div className="p-5 rounded-2xl bg-slate-900 text-white">
              <div className="text-xs uppercase tracking-widest text-sky-300">Follow along</div>
              <div className="mt-3 flex items-center gap-3">
                {[
                  { Icon: Github, href: personalInfo.socials.github },
                  { Icon: Linkedin, href: personalInfo.socials.linkedin },
                  { Icon: Twitter, href: personalInfo.socials.twitter },
                ].map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="h-11 w-11 rounded-xl bg-white/10 hover:bg-sky-500 grid place-items-center transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="lg:col-span-3 p-8 rounded-3xl bg-white border border-sky-100 shadow-xl shadow-sky-100/40 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="name">Your name</Label>
                <Input id="name" name="name" value={form.name} onChange={onChange} placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="jane@company.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" value={form.subject} onChange={onChange} placeholder="Let's build a dashboard" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={6} value={form.message} onChange={onChange} placeholder="Tell me about your project, timeline and budget..." />
            </div>
            <Button type="submit" disabled={sending} className="btn-glow w-full h-12 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-base">
              <Send className="h-4 w-4 mr-2" />
              {sending ? "Sending..." : "Send message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;