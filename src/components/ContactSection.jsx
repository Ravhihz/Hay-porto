import { socials } from "../data/portfolio";
import SectionWrapper from "./SectionWrapper";

export default function ContactSection({ visible }) {
  const anim = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";

  const contacts = [
    { icon: "✉️", label: "Email", value: socials.email, href: `mailto:${socials.email}` },
    { icon: "📱", label: "Telepon", value: socials.phone.replace("+62", "+62 "), href: `tel:${socials.phone}` },
    { icon: "💼", label: "LinkedIn", value: "in/hayaygy", href: socials.linkedin },
  ];

  return (
    <section id="kontak" className="py-24 px-6 navy-gradient text-white relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-1/2 -right-1/5 w-[500px] h-[500px] border border-gold/[0.08] rounded-full" />
      <div className="absolute -bottom-1/3 -left-1/10 w-[400px] h-[400px] border border-gold/[0.06] rounded-full" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-[1.5px] w-8 bg-gold-light" />
          <span className="text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-gold-light">
            06 — Kontak
          </span>
        </div>
        <h2 className="serif text-3xl md:text-4xl font-bold mb-3 text-white tracking-tight">Hubungi Saya</h2>
        <p className="max-w-lg mb-10 text-[0.95rem] text-white/60">
          Tertarik untuk berdiskusi atau memiliki peluang kerja sama? Silakan hubungi saya.
        </p>

        <div className="grid sm:grid-cols-3 gap-5">
          {contacts.map((c, i) => (
            <div
              key={i}
              className={`bg-white/5 backdrop-blur-sm border border-white/[0.08] p-7 rounded-lg text-center transition-all duration-400 hover:bg-white/[0.08] hover:-translate-y-1 ${anim}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-2xl mb-3">{c.icon}</div>
              <h4 className="text-[0.7rem] tracking-[0.15em] uppercase text-gold mb-2 font-semibold">{c.label}</h4>
              <a
                href={c.href}
                target={c.label === "LinkedIn" ? "_blank" : undefined}
                rel={c.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                className="text-white/80 text-[0.9rem] no-underline transition-colors hover:text-gold-light"
              >
                {c.value}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
