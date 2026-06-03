//importo Link que sirve como un anchor
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="bg-[#1a1a2e] border-b border-[#3a3560] sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/">
            <span className="text-[#b39ddb] font-bold text-xl">
              ⚽ LPF Paraná
            </span>
          </Link>
        </div>
        <div className="flex gap-6 text-sm text-[#8a7fa0]">
          <Link
            to="/noticias"
            className="hover:text-[#b39ddb] transition-colors">
            Noticias
          </Link>
          <Link
            to="/fixture"
            className="hover:text-[#b39ddb] transition-colors">
            Fixture
          </Link>
          <Link to="/tabla" className="hover:text-[#b39ddb] transition-colors">
            Tabla
          </Link>
        </div>
      </div>
    </nav>
  );
};
