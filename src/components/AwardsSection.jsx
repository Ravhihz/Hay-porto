import { awards } from "../data/portfolio";
import SectionWrapper from "./SectionWrapper";

export default function AwardsSection({ visible }) {
  const anim = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";

  return (
    <SectionWrapper
      id="penghargaan"
      number="05"
      label="Pencapaian"
      title="Penghargaan & Sertifikasi"
      desc="Pengakuan dan pencapaian yang saya raih."
    >
      <div className="grid sm:grid-cols-3 gap-5">
        {awards.map((award, i) => (
          <div
            key={i}
            className={`bg-white p-7 rounded-lg shadow-[0_4px_30px_rgba(26,35,50,0.08)] text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(26,35,50,0.12)] ${anim}`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <div className="w-12 h-12 navy-gradient rounded-full flex items-center justify-center mx-auto mb-4 text-xl">
              {award.icon}
            </div>
            <h4 className="serif text-lg font-bold text-navy mb-1">{award.title}</h4>
            <p className="text-[0.8rem] text-slate-400">{award.desc}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
