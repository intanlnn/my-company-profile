import React from 'react';
import { Instagram, Facebook } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section / Jumbotron */}
      <div className="relative h-[600px] bg-gray-800 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-60"></div>
        <img 
          src="/satria.png" 
          alt="Satria Security"
          className="w-full h-full object-cover"
        />

        {/* Navbar */}
        <div className="absolute top-0 left-0 right-0 z-5">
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
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <div className="bg-red-800/50 px-6 py-2 mb-3 rounded-md">
            <h1 className="font-['Jomolhari'] text-xl md:text-2xl tracking-wide">
              SELAMAT DATANG DI
            </h1>
          </div>
          <h2 className="font-['Jomolhari'] text-2xl md:text-3xl leading-tight">
            PT SATRIA SECURITY NUSANTARA PERTAMA
          </h2>
        </div>
      </div>

      {/* VISI & MISI Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-center">
            <h2 className="relative font-['Jomolhari'] text-2xl md:text-3xl mb-12 pb-2 text-[#3D3D3D] after:content-[''] after:block after:w-[200px] after:h-[2px] after:bg-gray-800 after:mx-auto after:mt-2 text-center">
              VISI & MISI
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Visi */}
            <div className="border-2 border-gray-300 rounded-3xl p-6 md:p-8 shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl">
              <h3 className="font-['Jomolhari'] font-bold text-xl md:text-2xl text-center mb-6 text-[#3D3D3D]">VISI</h3>
              <p className="text-justify leading-relaxed text-gray-700 font-['Jomolhari']">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* Misi */}
            <div className="border-2 border-gray-300 rounded-3xl p-6 md:p-8 shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl">
              <h3 className="font-['Jomolhari'] font-bold text-xl md:text-2xl text-center mb-6 text-[#3D3D3D]">MISI</h3>
              <p className="text-justify leading-relaxed text-gray-700 font-['Jomolhari']">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEJARAH Section */}
      <section className="-mt-6 md:-mt-8 py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-center">
            <h2 className="relative font-['Jomolhari'] text-2xl md:text-3xl mb-6 pb-1 text-[#3D3D3D] after:content-[''] after:block after:w-[200px] after:h-[2px] after:bg-gray-800 after:mx-auto after:mt-2 text-center">
              SEJARAH
            </h2>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-5">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div
                className="w-28 h-28 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center"
                style={{ boxShadow: "0 -8px 15px rgba(0,0,0,0.1), 0 8px 15px rgba(0,0,0,0.1)" }}
              >
                <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Text Content */}
            <div className="flex-1">
              <p className="text-justify leading-relaxed text-gray-500 font-['Jomolhari'] text-base md:text-lg">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            
            {/* Left Side */}
            <div className="flex items-center gap-3 md:gap-4">
              <img src="/logo.png" alt="PT Satria Logo" className="h-16 w-16 md:h-20 md:w-20 object-contain" />
              <p className="font-['Jomolhari'] text-sm md:text-base leading-tight text-center md:text-left">
                PT SATRIA NUSANTARA INDONESIA PERTAMA
              </p>
            </div>

            {/* Center Links */}
            <div className="flex flex-col text-center md:text-left">
              <div className="flex justify-center md:justify-start font-['Jomolhari'] gap-4 md:gap-6">
                <a href="#" className="hover:text-red-400 transition-colors">Beranda</a>
                <a href="#" className="hover:text-red-400 transition-colors">Artikel</a>
              </div>
              <div className="flex justify-center md:justify-start font-['Jomolhari'] gap-4 md:gap-6 mt-2">
                <a href="#" className="hover:text-red-400 transition-colors">Tentang</a>
                <a href="#" className="hover:text-red-400 transition-colors">Rekrutmen</a>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block h-24 w-px bg-gray-600"></div>

            {/* Right Side - Social Media */}
            <div className="text-center md:text-left">
                <h3 className="font-['Jomolhari'] mb-3 md:mb-4 text-sm md:text-base">Media Sosial</h3>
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
