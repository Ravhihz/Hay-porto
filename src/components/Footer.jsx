import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-navy py-6 px-6 text-center border-t border-white/5">
      <p className="text-white/30 text-[0.8rem]">
        © 2025 {profile.name}. Seluruh hak cipta dilindungi.
      </p>
    </footer>
  );
}
