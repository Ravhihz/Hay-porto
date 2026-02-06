import { hardSkills, softSkills } from "../data/portfolio";
import SectionWrapper from "./SectionWrapper";
import SkillItem from "./SkillItem";

export default function SkillsSection({ visible }) {
  const anim = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";

  return (
    <SectionWrapper
      id="keahlian"
      number="04"
      label="Keahlian"
      title="Kompetensi"
      desc="Kemampuan teknis dan non-teknis yang saya kembangkan."
      bg="bg-warm"
    >
      <div className="grid md:grid-cols-2 gap-10">
        <div className={`transition-all duration-1000 ${anim}`}>
          <h3 className="serif text-xl font-bold text-navy mb-5 pb-3 border-b border-gold/20">Hard Skill</h3>
          <div className="flex flex-col gap-3">
            {hardSkills.map((s, i) => <SkillItem key={i} skill={s} />)}
          </div>
        </div>
        <div className={`transition-all duration-1000 delay-200 ${anim}`}>
          <h3 className="serif text-xl font-bold text-navy mb-5 pb-3 border-b border-gold/20">Soft Skill</h3>
          <div className="flex flex-col gap-3">
            {softSkills.map((s, i) => <SkillItem key={i} skill={s} />)}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
