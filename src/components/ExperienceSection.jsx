import { experiences } from "../data/portfolio";
import SectionWrapper from "./SectionWrapper";
import TimelineItem from "./TimelineItem";

export default function ExperienceSection({ visible }) {
  return (
    <SectionWrapper
      id="pengalaman"
      number="02"
      label="Pengalaman"
      title="Riwayat Kerja & Organisasi"
      desc="Pengalaman profesional dan organisasi yang membentuk kompetensi saya."
      bg="bg-warm"
    >
      <div className="relative before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[1.5px] before:bg-gradient-to-b before:from-gold before:to-gold/20">
        {experiences.map((exp, i) => (
          <TimelineItem key={i} experience={exp} visible={visible} />
        ))}
      </div>
    </SectionWrapper>
  );
}
