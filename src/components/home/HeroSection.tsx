import { Link } from "react-router-dom";
import { Rocket, Search } from "lucide-react";

interface FeatureBadge {
  icon: string;
  title: string;
  sub: string;
}

const featureBadges: FeatureBadge[] = [
  { icon: "✨", title: "Caption Kreatif", sub: "Hasil unik & menarik" },
  { icon: "#", title: "Hashtag Cerdas", sub: "Relevan & trending" },
  { icon: "⚡", title: "Cepat & Praktis", sub: "Hemat waktu" },
  { icon: "🤍", title: "Cocok untuk Semua", sub: "Semua jenis konten" },
];

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-purple-50 via-white to-indigo-50 py-5 px-4">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">

        {/* Left */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 text-xs font-medium px-4 py-2 rounded-full mb-6">
            AI Powered Caption Generator
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Buat Caption Instagram
            <br />
            Menarik dengan{" "}
            <span className="text-purple-600 decoration-wavy decoration-purple-300">
              AI
            </span>{" "}
            <span className="text-purple-400">✦</span>
          </h1>

          <p className="text-gray-500 text-lg mb-8 leading-relaxed">
            Unggah foto atau tulis deskripsi, dan biarkan AI membuat caption
            yang kreatif, relevan, dan siap untuk posting!
          </p>

          {/* Feature Badges */}
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
            {featureBadges.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-2 bg-white rounded-xl px-4 py-2 shadow-sm border border-gray-100"
              >
                <span className="text-purple-500 font-bold">{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-gray-800">{item.title}</p>
                  <p className="text-xs text-gray-400">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <Link
              to="/generator"
              className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-md shadow-purple-200"
            > <Rocket size={18}/> Mulai Buat Caption
            </Link>
            <a
              href="#fitur"
              className="flex items-center justify-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium px-6 py-3 rounded-xl transition-colors"
            >
              <Search size={18}/> Lihat Fitur
            </a>
          </div>
        </div>

        {/* Right — Demo Card */}
        <div className="flex-1 w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Window dots */}
            <div className="bg-gray-100 px-4 py-2 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
            </div>

            {/* Demo image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80"
                alt="Demo foto pantai sunset"
                className="w-full h-52 object-cover"
              />
              {/* Caption bubble */}
              <div className="absolute top-3 right-3 bg-white rounded-xl p-3 shadow-lg max-w-48">
                <p className="text-xs font-semibold text-purple-600 mb-1">
                  AI Generated Caption ✨
                </p>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Senja selalu punya cara untuk membuat hati tenang. 🌅 Nikmati
                  setiap momen kecil dalam hidupmu. 💜
                </p>
                <p className="text-xs text-purple-500 mt-2">
                  #sunset #beachvibes #healing
                </p>
              </div>
            </div>

            {/* Demo controls */}
            <div className="p-4">
              <p className="text-xs text-gray-400 mb-2">Pilihan Panjang</p>
              <div className="flex gap-2 items-center">
                <button className="text-xs px-3 py-1.5 bg-purple-600 text-white rounded-lg font-medium">
                  Pendek
                </button>
                <button className="text-xs px-3 py-1.5 border border-gray-200 text-gray-600 rounded-lg">
                  Sedang
                </button>
                <button className="text-xs px-3 py-1.5 border border-gray-200 text-gray-600 rounded-lg">
                  Panjang
                </button>
                <Link
                  to="/generator"
                  className="ml-auto text-xs px-4 py-1.5 bg-purple-600 text-white rounded-lg font-medium"
                >
                  ✨ Generate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}