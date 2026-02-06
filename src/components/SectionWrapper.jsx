export default function SectionWrapper({ id, number, label, title, desc, bg, children, dark }) {
  return (
    <section id={id} className={`py-24 px-6 ${bg || ""}`}>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-[1.5px] w-8 bg-gold" />
          <span className={`text-[0.7rem] font-semibold tracking-[0.2em] uppercase ${dark ? "text-gold-light" : "text-gold"}`}>
            {number} — {label}
          </span>
        </div>
        <h2 className={`serif text-3xl md:text-4xl font-bold mb-3 tracking-tight ${dark ? "text-white" : "text-navy"}`}>
          {title}
        </h2>
        {desc && (
          <p className={`max-w-lg mb-10 text-[0.95rem] ${dark ? "text-white/60" : "text-slate-500"}`}>
            {desc}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
