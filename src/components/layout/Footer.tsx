import { Link } from "react-router-dom";
import log from "../../assets/log.png"

interface FooterLink {
  to: string;
  label: string;
}

const footerLinks: FooterLink[] = [
  { to: "/", label: "Beranda" },
  { to: "/generator", label: "Generator Caption" },
  { to: "/history", label: "Riwayat" },
];

const features: string[] = [
  "Caption dari Foto",
  "Pilihan Gaya Caption",
  "Hashtag Otomatis",
  "Multi Bahasa",
  "Simpan & Favorit",
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center">
                <span className="text-white text-sm">
                  <img src={log} alt="logo" className="w-20 h-20 object-cover"></img>
                </span>
              </div>
              <span className="font-bold text-white">
                InstaCaption <span className="text-purple-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Buat caption Instagram yang menarik dan kreatif hanya dengan beberapa klik menggunakan teknologi AI.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-medium text-sm mb-3">Navigasi</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm hover:text-purple-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-white font-medium text-sm mb-3">Fitur</h4>
            <ul className="space-y-2 text-sm">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-purple-400 text-xs">✦</span> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-600">
            © 2026 InstaCaption AI. Dibuat dengan indah menggunakan React + AI
          </p>
          <p className="text-xs text-gray-600">
            InstaCaption AI – Bantu kontenmu lebih menarik dengan kekuatan AI
          </p>
        </div>
      </div>
    </footer>
  );
}