import { type CaptionOptions } from "../../types";

interface StyleOption {
  id: CaptionOptions["style"];
  label: string;
  icon: string;
}

interface LengthOption {
  id: CaptionOptions["length"];
  label: string;
  desc: string;
}

const styles: StyleOption[] = [
  { id: "aesthetic", label: "Aesthetic", icon: "✨" },
  { id: "lucu", label: "Lucu", icon: "😄" },
  { id: "motivasi", label: "Motivasi", icon: "🔥" },
  { id: "formal", label: "Formal", icon: "💼" },
  { id: "romantic", label: "Romantis", icon: "💜" },
  { id: "santai", label: "Santai", icon: "😎" },
];

const lengths: LengthOption[] = [
  { id: "pendek", label: "Pendek", desc: "1 - 2 kalimat" },
  { id: "sedang", label: "Sedang", desc: "3 - 4 kalimat" },
  { id: "panjang", label: "Panjang", desc: "5+ kalimat" },
];

interface Props {
  options: CaptionOptions;
  onChange: (options: CaptionOptions) => void;
}

export default function CaptionOptionsPanel({ options, onChange }: Props) {
  const set = <K extends keyof CaptionOptions>(key: K, val: CaptionOptions[K]) =>
    onChange({ ...options, [key]: val });

  return (
    <div className="space-y-5">
      {/* Gaya Caption */}
      <div>
        <p className="text-sm font-semibold text-gray-800 mb-2">2. Gaya Caption</p>
        <div className="flex flex-wrap gap-2">
          {styles.map((s) => (
            <button
              key={s.id}
              onClick={() => set("style", s.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                options.style === s.id
                  ? "bg-purple-600 text-white border-purple-600"
                  : "border-gray-200 text-gray-600 hover:border-purple-400 hover:text-purple-600"
              }`}
            >
              <span>{s.icon}</span> {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Panjang Caption */}
      <div>
        <p className="text-sm font-semibold text-gray-800 mb-1">3. Panjang Caption</p>
        <p className="text-xs text-gray-400 mb-3">Pilih panjang caption yang kamu inginkan</p>
        <div className="flex gap-4">
          {lengths.map((l) => (
            <label
              key={l.id}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div
                onClick={() => set("length", l.id)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                  options.length === l.id
                    ? "border-purple-600"
                    : "border-gray-300"
                }`}
              >
                {options.length === l.id && (
                  <div className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                )}
              </div>
              <div onClick={() => set("length", l.id)}>
                <p className="text-sm font-medium text-gray-700">{l.label}</p>
                <p className="text-xs text-gray-400">{l.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="flex gap-4">
        {(
          [
            { key: "hashtag" as const, label: "Hashtag Otomatis" },
            { key: "emoji" as const, label: "Emoji Otomatis" },
          ]
        ).map((toggle) => (
          <button
            key={toggle.key}
            onClick={() => set(toggle.key, !options[toggle.key])}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              options[toggle.key]
                ? "bg-purple-100 text-purple-700 border-purple-300"
                : "border-gray-200 text-gray-500 hover:border-purple-300"
            }`}
          >
            <span
              className={`w-3 h-3 rounded-full ${
                options[toggle.key] ? "bg-purple-600" : "bg-gray-300"
              }`}
            />
            {toggle.label}
          </button>
        ))}
      </div>
    </div>
  );
}