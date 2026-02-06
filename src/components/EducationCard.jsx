export default function EducationCard({ edu, visible }) {
  const anim = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";

  return (
    <div className={`bg-white p-7 rounded-lg shadow-[0_4px_30px_rgba(26,35,50,0.08)] transition-all duration-500 relative overflow-hidden group hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(26,35,50,0.12)] ${anim}`}>
      {/* Top gold bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] gold-gradient scale-x-0 origin-left transition-transform duration-400 group-hover:scale-x-100" />

      <h3 className="serif text-xl font-bold text-navy mb-1">{edu.degree}</h3>
      <p className="text-slate-500 text-[0.9rem] mb-3">{edu.school}</p>
      <div className="flex justify-between items-center">
        <span className="text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-gold">
          {edu.year}
        </span>
        <span className="bg-gold/10 text-gold font-bold text-[0.85rem] px-3 py-1 rounded-full">
          IPK {edu.gpa}
        </span>
      </div>
    </div>
  );
}
