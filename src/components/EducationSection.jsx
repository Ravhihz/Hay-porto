import { education } from "../data/portfolio";
import SectionWrapper from "./SectionWrapper";
import EducationCard from "./EducationCard";

export default function EducationSection({ visible }) {
  return (
    <SectionWrapper
      id="pendidikan"
      number="03"
      label="Pendidikan"
      title="Riwayat Pendidikan"
      desc="Latar belakang akademik yang membentuk fondasi profesional saya."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {education.map((edu, i) => (
          <EducationCard key={i} edu={edu} visible={visible} />
        ))}
      </div>
    </SectionWrapper>
  );
}
