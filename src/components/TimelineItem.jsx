export default function TimelineItem({ experience, visible }) {
  const anim = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";

  return (
    <div className={`pl-10 pb-10 last:pb-0 relative transition-all duration-800 ${anim}`}>
      {/* Dot */}
      <div className="absolute left-[-5px] top-1.5 w-[11px] h-[11px] rounded-full bg-gold border-[3px] border-cream" />

      <div className="text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-gold mb-1.5">
        {experience.date}
      </div>
      <h3 className="serif text-xl font-bold text-navy mb-1">{experience.title}</h3>
      <p className="text-[0.85rem] text-slate-400 italic mb-3">{experience.subtitle}</p>
      <ul className="text-slate-500 text-[0.9rem] leading-relaxed">
        {experience.items.map((item, i) => (
          <li key={i} className="mb-1.5 pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-gold before:font-bold">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
