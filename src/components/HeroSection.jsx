import { profile } from "../data/portfolio";
import { scrollTo } from "../hooks/useScrollSpy";

export default function HeroSection({ visible }) {
  const anim = visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";

  return (
    <section id="beranda" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Navy diagonal background */}
      <div className="absolute top-0 right-0 w-[45%] h-full navy-gradient hidden md:block"
        style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)" }} />
      <div className="absolute top-0 right-0 w-full h-[45%] navy-gradient block md:hidden opacity-90"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 60%)" }} />

      {/* Decorative circle */}
      <div className="absolute top-1/2 right-[20%] -translate-y-1/2 translate-x-1/2 w-72 h-72 border border-gold/15 rounded-full hidden md:block" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 w-full">
        <div className={`max-w-xl transition-all duration-1000 ${anim}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1.5px] w-10 bg-gold line-anim" />
            <span className="text-[0.75rem] font-semibold tracking-[0.15em] uppercase text-gold">
              Portfolio
            </span>
          </div>

          <h1 className="serif text-[clamp(2.5rem,5vw,3.8rem)] font-bold text-navy leading-[1.15] mb-4 tracking-tight">
            {profile.name.split(" ").slice(0, 1)}<br />
            {profile.name.split(" ").slice(1, 2)}{" "}
            <em className="text-gold font-medium italic">{profile.name.split(" ").slice(2).join(" ")}</em>
          </h1>

          <p className="text-[1.05rem] text-slate-500 mb-8 max-w-md leading-relaxed">
            {profile.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => scrollTo("kontak")}
              className="px-8 py-3.5 bg-navy text-white text-[0.85rem] font-semibold tracking-[0.05em] uppercase rounded transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(26,35,50,0.2)]"
            >
              Hubungi Saya ↓
            </button>
            <button
              onClick={() => scrollTo("pengalaman")}
              className="px-8 py-3.5 border-[1.5px] border-gold/20 text-navy text-[0.85rem] font-semibold tracking-[0.05em] uppercase rounded transition-all duration-300 hover:border-gold hover:text-gold hover:-translate-y-0.5"
            >
              Lihat Pengalaman
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
