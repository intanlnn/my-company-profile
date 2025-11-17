"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Email dan password wajib diisi");
      return;
    }

    try {
      const res = await fetch("/api/admin/login_adm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login gagal");
        return;
      }

      // Simpan token di cookie selama 1 jam
      document.cookie = `token=${data.token}; path=/; max-age=3600; SameSite=Lax`;

      // Redirect ke halaman dashboard admin
      router.push("/admin/beranda_adm");
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan, coba lagi");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: "#1E1E1E" }}>
      <div className="bg-white rounded-3xl shadow-xl p-10 w-[320px] text-center">
        <h2 className="text-xl font-semibold mb-3 text-black">LOGIN</h2>

        <Image src="/logo.png" alt="Logo Satria" width={80} height={80} className="mx-auto mb-4" />

        <form className="space-y-3 text-left" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">EMAIL</label>
            <input
              type="email"
              placeholder="Masukkan Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-full focus:outline-none"
              style={{ backgroundColor: "#1E1E1E", color: "#FFFFFF" }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">PASSWORD</label>
            <input
              type="password"
              placeholder="Masukkan Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-full focus:outline-none"
              style={{ backgroundColor: "#1E1E1E", color: "#FFFFFF" }}
            />
          </div>

          <button
            type="button"
            className="login-btn w-full py-2 rounded-full border transition-all duration-300 transform"
            style={{ backgroundColor: "#FFFFFF", borderColor: "#1E1E1E", color: "#1E1E1E" }}
            onClick={handleLogin}
          >
            LOGIN
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-4">
          Belum Punya Akun? <a href="#" className="text-blue-500">Daftar</a>
        </p>
      </div>

      <style jsx>{`
        input::placeholder { color: #ffffff; }
        .login-btn:hover {
          background-color: #e43636;
          color: #ffffff;
          border-color: #e43636;
          transform: scale(1.05);
          box-shadow: 0 4px 10px rgba(228, 54, 54, 0.5);
        }
      `}</style>
    </div>
  );
}
