interface Feature {
  icon: string;
  title: string;
  desc: string;
  color: string;
}

const features: Feature[] = [
  {
    icon: "🖼️",
    title: "Upload Foto",
    desc: "Unggah foto favoritmu, AI akan memahami kontennya dan membuat caption yang sesuai.",
    color: "bg-purple-50",
  },
  {
    icon: "📝",
    title: "Deskripsi Bebas",
    desc: "Tulis deskripsi atau poin penting, AI akan merangkainya menjadi caption menarik.",
    color: "bg-blue-50",
  },
  {
    icon: "📏",
    title: "Opsi Panjang Caption",
    desc: "Pilih caption pendek, sedang, atau panjang sesuai kebutuhanmu.",
    color: "bg-green-50",
  },
  {
    icon: "🔄",
    title: "Regenerate Caption",
    desc: "Hasil kurang cocok? Regenerate untuk mendapatkan caption yang lebih sesuai seleramu.",
    color: "bg-orange-50",
  },
  {
    icon: "🤍",
    title: "Simpan & Salin",
    desc: "Simpan caption favoritmu dan salin dengan sekali klik untuk langsung digunakan.",
    color: "bg-pink-50",
  },
  {
    icon: "🌐",
    title: "Multi Bahasa",
    desc: "Generate caption dalam Bahasa Indonesia atau Inggris sesuai kebutuhanmu.",
    color: "bg-indigo-50",
  },
];

export default function FeaturesSection() {
  return (
    <section id="fitur" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Fitur Unggulan <span className="text-purple-500">✦</span>
          </h2>
          <p className="text-gray-500">Semua yang kamu butuhkan untuk membuat caption terbaik</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex items-start gap-4 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow bg-white"
            >
              <div className={`${f.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0`}>
                {f.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}