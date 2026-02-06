export default function SkillItem({ skill }) {
  return (
    <div className="flex items-center gap-4 p-3 px-4 bg-white rounded-md shadow-[0_4px_30px_rgba(26,35,50,0.08)] transition-all duration-300 hover:translate-x-1.5 hover:shadow-[0_8px_40px_rgba(26,35,50,0.12)]">
      <div className="w-9 h-9 bg-gold/10 rounded-lg flex items-center justify-center text-base shrink-0">
        {skill.icon}
      </div>
      <span className="font-medium text-navy text-[0.9rem]">{skill.name}</span>
    </div>
  );
}
