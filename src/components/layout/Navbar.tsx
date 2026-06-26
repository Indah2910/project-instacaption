import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import log from "../../assets/log.png";

interface NavItem {
  to: string;
  label: string;
  hash: boolean;
  sectionId?: string;
}

const navLinks: NavItem[] = [
  { to: "/", label: "Beranda", hash: false },
  { to: "/generator", label: "Generator", hash: false },
  { to: "/", label: "Fitur", hash: true, sectionId: "fitur" },
  { to: "/", label: "Cara Kerja", hash: true, sectionId: "cara-kerja" },
  { to: "/", label: "Tentang", hash: true, sectionId: "tentang" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState<string>("beranda");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setActiveItem("beranda");
  };

  const handleHashClick = (sectionId: string) => {
    setActiveItem(sectionId);
    setMenuOpen(false);

    const scrollToSection = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    };

    if (location.pathname !== "/") {
      // Kalau bukan di beranda, navigate dulu ke "/" lalu scroll
      navigate("/");
      setTimeout(scrollToSection, 100);
    } else {
      // Sudah di beranda, langsung scroll
      scrollToSection();
    }
  };

  const handlePageClick = (label: string) => {
    setActiveItem(label.toLowerCase());
    setMenuOpen(false);
  };

  const isActive = (link: NavItem): boolean => {
    if (link.hash) {
      return activeItem === link.sectionId;
    }
    if (link.to === "/") {
      return activeItem === "beranda";
    }
    return activeItem === link.label.toLowerCase();
  };

  const getClass = (link: NavItem) => {
    const base = "text-sm font-medium transition-colors pb-1 cursor-pointer";
    return isActive(link)
      ? `${base} text-purple-600 border-b-2 border-purple-600`
      : `${base} text-gray-600 hover:text-purple-600`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2"
            onClick={() => handlePageClick("Beranda")}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center">
              <span className="text-white text-lg">
                <img src={log} alt="logo" className="w-20 h-20 object-cover"></img>
              </span>
            </div>
            <div>
              <p className="font-bold text-gray-900 leading-none">
                InstaCaption <span className="text-purple-600">AI</span>
              </p>
              <p className="text-xs text-gray-400">AI Caption Generator</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) =>
              link.hash ? (
                <button
                  key={link.sectionId}
                  className={getClass(link)}
                  onClick={() => handleHashClick(link.sectionId!)}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.to + link.label}
                  to={link.to}
                  className={getClass(link)}
                  onClick={() => handlePageClick(link.label)}
                >
                  {link.label}
                </Link>
              )
            )}
            {user && (
              <Link
                to="/history"
                className={
                  activeItem === "history"
                    ? "text-sm font-medium text-purple-600 border-b-2 border-purple-600 pb-1"
                    : "text-sm font-medium text-gray-600 hover:text-purple-600 pb-1"
                }
                onClick={() => handlePageClick("history")}
              >
                Riwayat
              </Link>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  Halo, <strong>{user.name}</strong>
                </span>
                <button
                  onClick={handleLogout}
                  className="text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => handlePageClick("login")}
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="text-sm px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
                  onClick={() => handlePageClick("register")}
                >
                  Daftar
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 flex flex-col gap-2">
            {navLinks.map((link) =>
              link.hash ? (
                <button
                  key={link.sectionId}
                  className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link)
                      ? "text-purple-600 bg-purple-50"
                      : "text-gray-700 hover:text-purple-600 hover:bg-gray-50"
                  }`}
                  onClick={() => handleHashClick(link.sectionId!)}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.to + link.label}
                  to={link.to}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link)
                      ? "text-purple-600 bg-purple-50"
                      : "text-gray-700 hover:text-purple-600 hover:bg-gray-50"
                  }`}
                  onClick={() => handlePageClick(link.label)}
                >
                  {link.label}
                </Link>
              )
            )}
            {user ? (
              <>
                <Link
                  to="/history"
                  className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-purple-600 hover:bg-gray-50"
                  onClick={() => handlePageClick("history")}
                >
                  Riwayat
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-left px-3 py-2 text-sm font-medium text-red-500"
                >
                  Keluar
                </button>
              </>
            ) : (
              <div className="flex gap-2 pt-2">
                <Link
                  to="/login"
                  className="flex-1 text-center text-sm py-2 border border-gray-300 rounded-lg text-gray-700"
                  onClick={() => handlePageClick("login")}
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="flex-1 text-center text-sm py-2 bg-purple-600 text-white rounded-lg"
                  onClick={() => handlePageClick("register")}
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}