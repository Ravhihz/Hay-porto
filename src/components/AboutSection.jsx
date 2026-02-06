import { profile } from "../data/portfolio";
import SectionWrapper from "./SectionWrapper";

export default function AboutSection({ visible }) {
  const anim = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";

  const details = [
    { label: "Nama", value: profile.name },
    { label: "Pendidikan", value: profile.degree },
    { label: "Domisili", value: profile.location },
    { label: "Minat Karier", value: profile.careerInterest },
    { label: "Status", value: profile.status },
  ];

  return (
    <SectionWrapper id="tentang" number="01" label="Tentang Saya" title="Profil Singkat">
      <div className="grid md:grid-cols-2 gap-10">
        <div className={`transition-all duration-1000 ${anim}`}>
          {profile.bio.map((p, i) => (
            <p key={i} className="text-slate-500 text-[0.95rem] mb-4 last:mb-0" dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </div>

        <div className={`flex flex-col gap-3 transition-all duration-1000 delay-200 ${anim}`}>
          {details.map((item, i) => (
            <div
              key={i}
              className="bg-white p-4 px-5 rounded-md shadow-[0_4px_30px_rgba(26,35,50,0.08)] flex justify-between items-center transition-all duration-300 border-l-3 border-transparent hover:border-l-gold hover:translate-x-1 hover:shadow-[0_8px_40px_rgba(26,35,50,0.12)]"
            >
              <span className="text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-slate-400">
                {item.label}
              </span>
              <span className="font-semibold text-navy text-[0.9rem] text-right">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
