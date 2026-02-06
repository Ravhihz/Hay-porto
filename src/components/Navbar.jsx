import { useState } from "react";
import { navLinks } from "../data/portfolio";
import { useScrolled, scrollTo } from "../hooks/useScrollSpy";

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isScrolled = useScrolled();

  const handleClick = (id) => {
    scrollTo(id);
    setMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-400 ${isScrolled ? "bg-cream/95 backdrop-blur-xl shadow-[0_1px_20px_rgba(26,35,50,0.06)] py-3" : "py-5"}`}>
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <button onClick={() => handleClick("beranda")} className="serif text-2xl font-bold text-navy tracking-tight">
          Aygy<span className="text-gold">.</span>
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleClick(link.id)}
              className={`relative text-[0.8rem] font-medium tracking-[0.05em] uppercase transition-colors duration-300 group ${
                activeSection === link.id ? "text-navy" : "text-slate-400 hover:text-navy"
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-[1.5px] bg-gold transition-all duration-300 ${
                activeSection === link.id ? "w-full" : "w-0 group-hover:w-full"
              }`} />
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden flex flex-col gap-[5px] p-1" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`w-6 h-[2px] bg-navy transition-all ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`w-6 h-[2px] bg-navy transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-[2px] bg-navy transition-all ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream/98 backdrop-blur-xl mx-4 mt-2 rounded-lg p-4 shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleClick(link.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeSection === link.id ? "text-navy bg-gold/10" : "text-slate-400"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
