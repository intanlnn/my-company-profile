'use client';
import React, { useState } from 'react';
import Link from 'next/link'; // ← WAJIB UNTUK NAVBAR LINK

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await fetch("/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert('Login Berhasil ✅');
      window.location.href = '/pendaftar/dashboard';

    } catch (error) {
      alert("Terjadi kesalahan server");
      console.error(error);
    }
  };

  const handleGoogleLogin = () => {
    const googleClientId = 'YOUR_GOOGLE_CLIENT_ID';
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback');
    const scope = encodeURIComponent('email profile');

    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${googleClientId}&redirect_uri=${redirectUri}&response_type=token&scope=${scope}`;
    window.location.href = googleAuthUrl;
  };

  return (
    <div className="min-h-screen bg-[#2A2A2A] flex flex-col px-4 sm:px-6 lg:px-8 relative">

      <div className= "absolute top-0 left-0 right-0 z-5">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            {/* Logo */}
            <div className="flex-shrink-0">
              <img
                src="/logo.png"
                alt="PT Satria Logo"
                className="h-28 w-28 md:h-40 md:w-40 object-contain"
              />
            </div>

            {/* Menu */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              <Link href="/Users/beranda">
                <span className="px-6 py-2 md:px-8 md:py-3 cursor-pointer bg-red-800/50 border border-white text-white rounded-full font-['Jomolhari'] text-sm md:text-base transition-all duration-300 hover:bg-red-800/70 hover:scale-105 hover:shadow-xl">
                  TENTANG
                </span>
              </Link>

              <Link href="/Users/artikel">
                <span className="px-6 py-2 md:px-8 md:py-3 cursor-pointer bg-red-800/50 border border-white text-white rounded-full font-['Jomolhari'] text-sm md:text-base transition-all duration-300 hover:bg-red-800/70 hover:scale-105 hover:shadow-xl">
                  ARTIKEL
                </span>
              </Link>

              <Link href="/Users/rekrut">
                <span className="px-6 py-2 md:px-8 md:py-3 cursor-pointer bg-red-800/50 border border-white text-white rounded-full font-['Jomolhari'] text-sm md:text-base transition-all duration-300 hover:bg-red-800/70 hover:scale-105 hover:shadow-xl">
                  REKRUTMEN
                </span>
              </Link>
            </div>

          </div>
        </div>
      </div>
      {/* ✅ NAVBAR SELESAI */}

      {/* Form Login */}
      <div className="flex-1 flex items-end justify-center pb-6 sm:pb-8 md:pb-12 pt-32 sm:pt-36 md:pt-40 lg:pt-48">
        <div className="bg-red-800/50 text-white rounded-3xl w-full max-w-sm px-6 py-8 shadow-3xl border border-[#a05252]">
          
          <h2 className="text-center text-2xl font-['Jomolhari'] font-bold mb-6">LOGIN</h2>

          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-2 bg-white text-black py-3 rounded-full mb-6 font-['Jomolhari']"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="h-5 w-5"
            />
            Login With Google
          </button>

          <hr className="border-gray-300 mb-6" />

          <label className="block mb-2 text-sm font-['Jomolhari'] font-bold">EMAIL</label>
          <input
            type="email"
            placeholder="Masukkan Email"
            className="w-full px-4 py-3 rounded-full bg-white text-black mb-4 font-['Jomolhari']"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="block mb-2 text-sm font-['Jomolhari'] font-bold">PASSWORD</label>
          <input
            type="password"
            placeholder="Masukkan Password"
            className="w-full px-4 py-3 rounded-full bg-white text-black mb-6 font-['Jomolhari']"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-full border border-white hover:bg-white/10 font-['Jomolhari']"
          >
            LOGIN
          </button>

          <p className="text-center text-sm mt-6 text-gray-200 font-['Jomolhari']">
            Belum Punya Akun?{' '}
            <a href="/Users/regist" className="underline hover:text-white">
              Daftar Sekarang
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}
