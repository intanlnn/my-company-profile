"use client";
import React from "react";
import { Instagram, Facebook } from "lucide-react";

export default function HalamanTerdaftar() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <div className="relative h-[400px] bg-gray-800 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-60"></div>
        <img
          src="/satria.png"
          alt="Satria Security"
          className="w-full h-full object-cover"
        />

        {/* Navbar */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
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
                {["TENTANG", "ARTIKEL", "REKRUTMEN"].map((item) => (
                  <button
                    key={item}
                    className="px-6 py-2 md:px-8 md:py-3 bg-red-800/50 border border-white text-white rounded-full font-['Jomolhari'] text-sm md:text-base transition-all duration-300 hover:bg-red-800/70 hover:scale-105 hover:shadow-xl"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 pt-35">
          <div className="flex flex-col items-center space-y-3">
            {/* Baris 1 */}
            <div className="bg-red-800/50 px-8 py-3 inline-block">
              <h1 className="font-['Jomolhari'] text-2xl md:text-3xl tracking-wide">
                DAFTAR MENJADI BAGIAN DARI
              </h1>
            </div>

            {/* Baris 2 */}
            <div className="bg-red-800/50 px-8 py-3 inline-block">
              <h1 className="font-['Jomolhari'] text-2xl md:text-3xl tracking-wide">
                PT. SATRIA SECURITY NUSANTARA PERTAMA
              </h1>
            </div>
          </div>

          {/* Teks penjelasan */}
          <h2 className="font-['Jomolhari'] text-base md:text-lg mt-6 tracking-wide text-white max-w-3xl">
            Silakan isi data diri Anda dengan lengkap dan benar untuk mengikuti proses rekrutmen online.
          </h2>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-xl mx-auto">
          {/* Card Terima Kasih */}
          <div className="bg-white border-2 border-red-800 rounded-3xl shadow-2xl p-8 md:p-12 text-center">
            <h1 className="font-['Jomolhari'] text-red-800 text-2xl md:text-3xl mb-6 border-b-2 border-red-800 pb-4 inline-block">
              TERIMA KASIH
            </h1>
            
            <div className="mt-8 space-y-4">
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                Terima kasih telah melengkapi seluruh persyaratan administrasi.
              </p>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                Saat ini proses seleksi administrasi sedang berlangsung. Mohon menunggu informasi lebih lanjut mengenai hasil seleksi.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Left Side */}
            <div className="flex items-center gap-3 md:gap-4">
              <img
                src="/logo.png"
                alt="PT Satria Logo"
                className="h-16 w-16 md:h-20 md:w-20 object-contain"
              />
              <p className="font-['Jomolhari'] text-sm md:text-base leading-tight text-center md:text-left">
                PT SATRIA NUSANTARA INDONESIA PERTAMA
              </p>
            </div>

            {/* Center Links */}
            <div className="flex flex-col text-center md:text-left">
              <div className="flex justify-center md:justify-start font-['Jomolhari'] gap-4 md:gap-6">
                <a href="#" className="hover:text-red-400 transition-colors">
                  Beranda
                </a>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Artikel
                </a>
              </div>
              <div className="flex justify-center md:justify-start font-['Jomolhari'] gap-4 md:gap-6 mt-2">
                <a href="#" className="hover:text-red-400 transition-colors">
                  Tentang
                </a>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Rekrutmen
                </a>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block h-24 w-px bg-gray-600"></div>

            {/* Right Side */}
            <div className="text-center md:text-left">
              <h3 className="font-['Jomolhari'] mb-3 md:mb-4 text-sm md:text-base">
                Media Sosial
              </h3>
              <div className="flex justify-center md:justify-start gap-4">
                <a href="#" className="hover:text-red-400 transition-colors">
                  <Instagram size={20} className="md:w-6 md:h-6" />
                </a>
                <a href="#" className="hover:text-red-400 transition-colors">
                  <Facebook size={20} className="md:w-6 md:h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}