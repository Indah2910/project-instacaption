import { useState } from "react";
import UploadArea from "../generator/UploadArea";
import CaptionOptionsPanel from "../generator/CaptionOptions";
import CaptionResult from "../generator/CaptionResult";
import { type CaptionOptions, type CaptionResult as CaptionResultType } from "../../types";
import { TriangleAlert } from "lucide-react"

type TabType = "foto" | "deskripsi";

const defaultOptions: CaptionOptions = {
  description: "",
  style: "aesthetic",
  length: "pendek",
  language: "indonesia",
  hashtag: true,
  emoji: true,
};



export default function GeneratorPage() {
  const [tab, setTab] = useState<TabType>("foto");
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [options, setOptions] = useState<CaptionOptions>(defaultOptions);
  const [result, setResult] = useState<CaptionResultType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageSelect = (file: File | null, url: string | null) => {
    setImage(file);
    setPreviewUrl(url);
    setResult(null);
  };

  const handleGenerate = async () => {
    if (tab === "foto" && !image) {
      setError("Upload foto terlebih dahulu.");
      return;
    }
    if (tab === "deskripsi" && !options.description.trim()) {
      setError("Tulis deskripsi terlebih dahulu.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      let response: Response;

      if (tab === "foto" && image) {
        const formData = new FormData();
        formData.append("image", image);
        formData.append("style", options.style);
        formData.append("length", options.length);
        formData.append("language", options.language);
        formData.append("hashtag", String(options.hashtag));
        formData.append("emoji", String(options.emoji));
        if (options.description) formData.append("description", options.description);

        response = await fetch(`${BASE_URL}/api/caption/generate`, {
          method: "POST",
          body: formData,
        });
      } else {
        response = await fetch(`${BASE_URL}/api/caption/generate-text`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            description: options.description,
            style: options.style,
            length: options.length,
            language: options.language,
            hashtag: options.hashtag,
            emoji: options.emoji,
          }),
        });
      }

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || "Gagal generate caption");
      }

      const data: CaptionResultType = await response.json();
      setResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan. Coba lagi.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-10 px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Buat Caption Instagram Menarik dengan{" "}
          <span className="text-purple-600">AI</span>
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Upload foto atau tulis deskripsi, pilih gaya, tentukan panjang caption, lalu dapatkan caption terbaik dalam hitungan detik!
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* LEFT PANEL */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Tab */}
            <div className="flex border-b border-gray-100">
              <button
                onClick={() => setTab("foto")}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-medium transition-colors ${
                  tab === "foto"
                    ? "text-purple-600 border-b-2 border-purple-600 bg-white"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Dari Foto
              </button>
              <button
                onClick={() => setTab("deskripsi")}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-medium transition-colors ${
                  tab === "deskripsi"
                    ? "text-purple-600 border-b-2 border-purple-600 bg-white"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Dari Deskripsi
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Tab Content */}
              {tab === "foto" ? (
                <div>
                  <p className="text-sm font-semibold text-gray-800 mb-1">1. Upload Foto</p>
                  <p className="text-xs text-gray-400 mb-3">
                    Upload foto yang ingin kamu buat caption-nya
                  </p>
                  <UploadArea
                    onImageSelect={handleImageSelect}
                    selectedImage={image}
                    previewUrl={previewUrl}
                  />
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold text-gray-800 mb-1">1. Deskripsi Konten</p>
                  <p className="text-xs text-gray-400 mb-3">
                    Ceritakan tentang foto atau konten yang ingin kamu posting
                  </p>
                  <textarea
                    value={options.description}
                    onChange={(e) => setOptions({ ...options, description: e.target.value })}
                    placeholder="Contoh: foto sunset di pantai Bali saat liburan keluarga, suasana tenang dan damai..."
                    rows={5}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-purple-400 resize-none"
                  />
                </div>
              )}

              {/* Options */}
              <CaptionOptionsPanel options={options} onChange={setOptions} />

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-400 rounded-xl px-4 py-4 text-sm text-red-600">
                  <TriangleAlert size={18}/> {error}
                </div>
              )}

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={loading}
                className={`w-full py-3.5 rounded-xl font-semibold text-white text-sm flex items-center justify-center gap-2 transition-all ${
                  loading
                    ? "bg-purple-400 cursor-not-allowed"
                    : "bg-purple-600 hover:bg-purple-700 active:scale-95 shadow-md shadow-purple-200"
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sedang Generate...
                  </>
                ) : (
                  <> Generate Caption</>
                )} 
              </button> 
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 min-h-96">
            <CaptionResult
              result={result}
              loading={loading}
              onRegenerate={handleGenerate}
              selectedLength={options.length}
            />
          </div>
        </div>

        
      </div>
    </div>
  );
}