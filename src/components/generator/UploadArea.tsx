import { useRef, useState } from "react";

interface Props {
  onImageSelect: (file: File | null, url: string | null) => void;
  selectedImage: File | null;
  previewUrl: string | null;
}

export default function UploadArea({ onImageSelect, selectedImage, previewUrl }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File | null) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    onImageSelect(file, url);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="w-full space-y-3">
      {/* Preview */}
      {previewUrl && (
        <div className="relative rounded-xl overflow-hidden border border-gray-200">
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full h-52 object-cover"
          />
          <button
            onClick={() => onImageSelect(null, null)}
            className="absolute top-2 right-2 bg-white text-gray-600 rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-red-50 hover:text-red-500 transition-colors font-bold text-sm"
          >
            ✕
          </button>
        </div>
      )}

      {/* Upload Box — hanya muncul jika belum ada foto */}
      {!previewUrl && (
        <div
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
            dragging
              ? "border-purple-400 bg-purple-50"
              : "border-gray-200 hover:border-purple-400 hover:bg-purple-50"
          }`}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center gap-1">
            <span className="text-purple-500 text-xl mb-1">↑</span>
            <p className="text-sm font-semibold text-purple-600">
              Klik untuk upload foto
            </p>
            <p className="text-xs text-gray-400">atau drag & drop file di sini</p>
            <p className="text-xs text-gray-400">JPG, PNG (max. 5MB)</p>
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
      />
    </div>
  );
}