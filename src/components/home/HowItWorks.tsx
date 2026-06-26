import { ReactNode } from "react";
import { Camera, Palette, PencilSparkles, Layers } from "lucide-react";

interface Step {
  num: string;
  icon: ReactNode;
  title: string;
  desc: string;
}

const steps: Step[] = [
  {
    num: "01",
    icon: <Camera size={20} className="text-white"/>,
    title: "Upload Foto atau Tulis Deskripsi",
    desc: "Pilih foto dari galerimu atau ketik deskripsi singkat tentang konten yang ingin kamu posting.",
  },
  {
    num: "02",
    icon: <Palette size={20} className="text-white"/>,
    title: "Pilih Gaya & Panjang Caption",
    desc: "Tentukan gaya caption (aesthetic, lucu, motivasi, formal) dan panjang yang kamu inginkan.",
  },
  {
    num: "03",
    icon: <PencilSparkles size={20} className="text-white"/>,
    title: "AI Generate Caption",
    desc: "Teknologi AI kami akan menganalisis dan menghasilkan caption yang kreatif dalam hitungan detik.",
  },
  {
    num: "04",
    icon: <Layers size={20} className="text-white"/>,
    title: "Salin & Posting",
    desc: "Salin caption beserta hashtag otomatis, lalu langsung posting ke Instagram. Semudah itu!",
  },
];

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="py-20 px-4 bg-linear-to-br from-purple-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Cara Kerja</h2>
          <p className="text-gray-500">Hanya 4 langkah mudah untuk caption yang sempurna</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              <div className="bg-white rounded-2xl border border-purple-100 p-6 text-center hover:shadow-lg transition-shadow h-full">
                <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-md shadow-purple-200">
                  {step.icon}
                </div>
                <div className="text-xs font-bold text-purple-400 mb-2 tracking-widest">
                  {step.num}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">{step.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 text-purple-300 text-xl z-10">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}