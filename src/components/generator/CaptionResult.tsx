import { useState } from "react";
import { type CaptionResult } from "../../types";
import { useAuth } from "../../context/AuthContext";
import { Sparkles, RotateCcw, Check, Copy } from "lucide-react";

interface CaptionVariant {
  label: string;
  caption: string;
  hashtags: string;
}

interface Props {
  result: CaptionResult | null;
  loading: boolean;
  onRegenerate: () => void;
  selectedLength: "pendek" | "sedang" | "panjang";
}

const labelColor: Record<string, string> = {
  Pendek: "bg-purple-100 text-purple-600",
  Sedang: "bg-blue-100 text-blue-600",
  Panjang: "bg-green-100 text-green-600",
};

function getSingleVariant(
  result: CaptionResult,
  length: "pendek" | "sedang" | "panjang"
): CaptionVariant {
  const sentences = result.caption.split(".");
  const allHashtags = result.hashtags.split(" ");

  if (length === "pendek") {
    return {
      label: "Pendek",
      caption: sentences.slice(0, 2).join(".").trim() + ".",
      hashtags: allHashtags.slice(0, 3).join(" "),
    };
  } else if (length === "sedang") {
    return {
      label: "Sedang",
      caption: sentences.slice(0, 4).join(".").trim() + ".",
      hashtags: allHashtags.slice(0, 5).join(" "),
    };
  } else {
    return {
      label: "Panjang",
      caption: result.caption,
      hashtags: result.hashtags,
    };
  }
}

export default function CaptionResult({ result, loading, onRegenerate, selectedLength }: Props) {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyAll = () => {
    if (!result) return;
    const variant = getSingleVariant(result, selectedLength);
    const all = `[${variant.label}]\n${variant.caption}\n${variant.hashtags}`;
    navigator.clipboard.writeText(all);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleSave = (variant: CaptionVariant) => {
    if (!user) return;
    const history = JSON.parse(localStorage.getItem("instacaption_history") || "[]");
    history.unshift({
      id: Date.now(),
      caption: variant.caption,
      hashtags: variant.hashtags,
      style: result?.style ?? "",
      date: new Date().toISOString(),
      favorite: false,
    });
    localStorage.setItem("instacaption_history", JSON.stringify(history));
  };

  /* Loading state */
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20">
        <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
        <p className="text-sm text-gray-500">AI sedang membuat caption untukmu...</p>
        <div className="w-full space-y-3 mt-2">
          {[85, 65, 75].map((w, i) => (
            <div
              key={i}
              className="h-3 bg-gray-100 rounded-full animate-pulse"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  /* Empty state */
  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
        <div className="text-gray-400">
          <Sparkles size={30} />
        </div>
        <p className="font-semibold text-gray-500">Hasil caption akan muncul di sini</p>
        <p className="text-sm text-gray-400">
          Upload foto atau tulis deskripsi, lalu klik Generate Caption
        </p>
      </div>
    );
  }

  const variant = getSingleVariant(result, selectedLength);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 flex items-center gap-1">
            Hasil Caption{" "}
            <span className="text-purple-500">
              <Sparkles size={18} />
            </span>
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Berikut adalah caption yang dihasilkan AI untuk fotomu
          </p>
        </div>
        <button
          onClick={handleCopyAll}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all ${
            copiedAll
              ? "bg-green-100 text-green-700 border-green-200"
              : "border-gray-200 text-gray-600 hover:border-purple-300"
          }`}
        >
          {copiedAll ? (
            <>
              <Check size={16} />
              Tersalin
            </>
          ) : (
            <>
              <Copy size={16} />
              Salin Semua
            </>
          )}
        </button>
      </div>

      {/* Single Variant Card */}
      <div className="border border-gray-100 rounded-2xl p-4 bg-white hover:shadow-sm transition-shadow">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                labelColor[variant.label] ?? "bg-gray-100 text-gray-600"
              }`}
            >
              {variant.label}
            </span>
            <p className="text-sm text-gray-800 leading-relaxed mt-2 whitespace-pre-wrap">
              {variant.caption}
            </p>
            {variant.hashtags && (
              <p className="text-xs text-purple-500 mt-1">{variant.hashtags}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2 shrink-0">
            <button
              onClick={() => handleCopy(`${variant.caption}\n\n${variant.hashtags}`)}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:border-purple-300 hover:text-purple-600 transition-colors text-sm"
              title="Salin"
            >
              {copied ? (<> <Check size={16}/> </>) : ( <> <Copy size={16}/> </>)}
            </button>
            <button
              onClick={() => handleSave(variant)}
              className="text-xs px-3 py-1.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
            >
              Gunakan
            </button>
          </div>
        </div>
      </div>

      {/* Regenerate */}
      <button
        onClick={onRegenerate}
        className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium flex items-center justify-center gap-2 hover:border-purple-400 hover:text-purple-600 transition-colors"
      >
        <RotateCcw size="18"/> Regenerate Caption
      </button>

      {!user && (
        <p className="text-xs text-center text-gray-400">
          <a href="/login" className="text-purple-500 hover:underline">
            Masuk
          </a>{" "}
          untuk menyimpan caption ke riwayat
        </p>
      )}
    </div>
  );
}