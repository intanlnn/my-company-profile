"use client";
import React from "react";
import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section / Jumbotron */}
      <div className="relative h-[600px] bg-gray-800 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-60"></div>
        <img
          src="/satria.png"
          alt="Satria Security"
          className="w-full h-full object-cover"
        />

        {/* Navbar */}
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

              {/* NAVBAR BUTTONS PAKAI <Link> */}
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

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <div className="bg-red-800/50 px-6 py-2 mb-3 rounded-md">
            <h1 className="font-['Jomolhari'] text-xl md:text-2xl tracking-wide">
              SELAMAT DATANG DI
            </h1>
          </div>
          <h2 className="font-['Jomolhari'] text-2xl md:text-3xl">
            PT SATRIA SECURITY NUSANTARA PERTAMA
          </h2>
        </div>
      </div>

      {/* VISI & MISI Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center font-['Jomolhari'] text-3xl mb-12 text-[#3D3D3D]">
            VISI & MISI
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="border-2 border-gray-300 rounded-3xl p-8 shadow-lg hover:scale-105 transition">
              <h3 className="text-center font-['Jomolhari'] text-2xl text-[#3D3D3D] mb-6">VISI</h3>
              <p className="text-gray-700 text-justify">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>

            <div className="border-2 border-gray-300 rounded-3xl p-8 shadow-lg hover:scale-105 transition">
              <h3 className="text-center font-['Jomolhari'] text-2xl text-[#3D3D3D] mb-6">MISI</h3>
              <p className="text-gray-700 text-justify">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEJARAH */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center font-['Jomolhari'] text-3xl mb-6 text-[#3D3D3D]">
            SEJARAH
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-5">
            <img src="/logo.png" className="w-40 h-40" />
            <p className="text-gray-500 text-justify">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit...
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <img src="/logo.png" className="h-20" />
            <p className="font-['Jomolhari'] text-sm">PT SATRIA NUSANTARA INDONESIA PERTAMA</p>
          </div>
          <div className="flex gap-6 font-['Jomolhari']">
            <Link href="/">Beranda</Link>
            <Link href="/artikel">Artikel</Link>
            <Link href="/tentang">Tentang</Link>
            <Link href="/rekrutmen">Rekrutmen</Link>
          </div>
          <div className="flex gap-4">
            <Instagram className="hover:text-red-400 cursor-pointer" />
            <Facebook className="hover:text-red-400 cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
}
