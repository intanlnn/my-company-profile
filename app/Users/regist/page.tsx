'use client';
import React from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const handleGoogleLogin = () => {
    const googleClientId = 'YOUR_GOOGLE_CLIENT_ID';
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback');
    const scope = encodeURIComponent('email profile');
    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${googleClientId}&redirect_uri=${redirectUri}&response_type=token&scope=${scope}`;
    window.location.href = googleAuthUrl;
  };

  return (
    <div className="min-h-screen bg-[#2A2A2A] flex flex-col px-4 sm:px-6 lg:px-8 relative font-['Jomolhari']">

      {/* ✅ NAVBAR */}
      <div className="absolute top-0 left-0 right-0 z-10">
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

            {/* Navbar Buttons */}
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

      {/* Spacer supaya card tidak ketindihan navbar */}
      <div className="flex-1 flex items-end justify-center pb-6 sm:pb-8 md:pb-12 pt-32 sm:pt-36 md:pt-40 lg:pt-48">
        <div className="bg-red-800/50 text-white rounded-3xl sm:rounded-[50px] w-full max-w-sm sm:max-w-md px-6 sm:px-8 py-8 sm:py-10 shadow-3xl border border-[#a05252]">

          <h2 className="text-center text-xl sm:text-2xl font-['Jomolhari'] font-bold mb-6">LOGIN</h2>

          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-2 bg-white text-black py-3 rounded-full mb-6"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="h-5 w-5"
            />
            Login With Google
          </button>

          <hr className="border-gray-300 mb-6" />

          <label className="block mb-2 text-sm font-bold">EMAIL</label>
          <input
            type="email"
            placeholder="Masukkan Email"
            className="w-full px-4 py-3 rounded-full bg-white text-black mb-4"
          />

          <label className="block mb-2 text-sm font-bold">PASSWORD</label>
          <input
            type="password"
            placeholder="Masukkan Password"
            className="w-full px-4 py-3 rounded-full bg-white text-black mb-6"
          />

          <button className="w-full py-3 rounded-full border border-white hover:bg-white/10">
            LOGIN
          </button>

        </div>
      </div>
    </div>
  );
}
