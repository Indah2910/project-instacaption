import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import log from "../../assets/log.png";
import { TriangleAlert } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  password: string;
  confirm: string;
}

interface StoredUser {
  name: string;
  email: string;
  password: string;
}

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("Semua field wajib diisi.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Password dan konfirmasi password tidak cocok.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const saved = localStorage.getItem("instacaption_users");
      const users: StoredUser[] = saved ? JSON.parse(saved) : [];
      if (users.find((u) => u.email === form.email)) {
        setError("Email sudah terdaftar.");
        setLoading(false);
        return;
      }
      users.push({ name: form.name, email: form.email, password: form.password });
      localStorage.setItem("instacaption_users", JSON.stringify(users));
      login({ name: form.name, email: form.email });
      navigate("/generator");
    }, 800);
  };

  const fields: { key: keyof FormState; label: string; type: string; placeholder: string }[] = [
    { key: "name", label: "Nama Lengkap", type: "text", placeholder: "Nama kamu" },
    { key: "email", label: "Email", type: "email", placeholder: "nama@gmail.com" },
    { key: "password", label: "Password", type: "password", placeholder: "Min. 6 karakter" },
    { key: "confirm", label: "Konfirmasi Password", type: "password", placeholder: "Ulangi password" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">
                <img src={log} alt="logo" className="w-20 h-20 object-cover"></img>
              </span>
            </div>
            <span className="font-bold text-xl text-gray-900">
              InstaCaption <span className="text-purple-600">AI</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Buat Akun</h1>
          <p className="text-gray-500 text-sm mt-1">Mulai buat caption Instagram yang menarik</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-400 transition-colors"
                />
              </div>
            ))}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 flex items-center gap-2">
                <TriangleAlert size={18}/> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl font-semibold text-white transition-all ${
                loading ? "bg-purple-400" : "bg-purple-600 hover:bg-purple-700 active:scale-95"
              }`}
            >
              {loading ? "Mendaftar..." : "Daftar Sekarang →"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Sudah punya akun?{" "}
            <Link to="/login" className="text-purple-600 font-semibold hover:underline">
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}