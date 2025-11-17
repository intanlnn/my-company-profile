'use client';
import { useState } from "react";
import { Instagram, Facebook, Search } from "lucide-react";

interface Article {
  id: number;
  title: string;
  image: string;
  description: string;
}

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [articles] = useState<Article[]>([]);

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <div className="relative h-[600px] bg-gray-800 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-60"></div>
        <img src="/satria.png" alt="Satria Security" className="w-full h-full object-cover" />

        {/* Navbar */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
              
              <div className="flex-shrink-0">
                <img src="/logo.png" alt="PT Satria Logo" className="h-28 w-28 md:h-40 md:w-40 object-contain" />
              </div>

              <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                <a href="/Users/beranda" className="px-6 py-2 md:px-8 md:py-3 bg-red-800/50 border border-white text-white rounded-full font-['Jomolhari'] text-sm md:text-base transition-all duration-300 hover:bg-red-800/70 hover:scale-105 hover:shadow-xl">
                  TENTANG
                </a>

                <a href="/Users/artikel" className="px-6 py-2 md:px-8 md:py-3 bg-red-800/50 border border-white text-white rounded-full font-['Jomolhari'] text-sm md:text-base transition-all duration-300 hover:bg-red-800/70 hover:scale-105 hover:shadow-xl">
                  ARTIKEL
                </a>

                <a href="/Users/rekrut" className="px-6 py-2 md:px-8 md:py-3 bg-red-800/50 border border-white text-white rounded-full font-['Jomolhari'] text-sm md:text-base transition-all duration-300 hover:bg-red-800/70 hover:scale-105 hover:shadow-xl">
                  REKRUTMEN
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <div className="bg-red-800/50 px-6 py-2 mb-3 rounded-md">
            <h1 className="font-['Jomolhari'] text-xl md:text-2xl tracking-wide">SELAMAT DATANG DI</h1>
          </div>
          <h2 className="font-['Jomolhari'] text-2xl md:text-3xl leading-tight">PT SATRIA SECURITY NUSANTARA PERTAMA</h2>
        </div>
      </div>

      {/* Artikel Section */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Search */}
          <div className="flex items-center justify-center mb-10">
            <div className="relative w-full max-w-xl">
              <input
                type="text"
                placeholder="cari artikel"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-10 py-3 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <div key={article.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                  <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 text-lg mb-2">{article.title}</h3>
                    <p className="text-gray-600 text-sm">{article.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 text-sm md:text-base">Belum ada artikel yang diunggah.</p>
          )}

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">

            <div className="flex items-center gap-3 md:gap-4">
              <img src="/logo.png" alt="PT Satria Logo" className="h-16 w-16 md:h-20 md:w-20 object-contain" />
              <p className="font-['Jomolhari'] text-sm md:text-base leading-tight text-center md:text-left">
                PT SATRIA NUSANTARA INDONESIA PERTAMA
              </p>
            </div>

            <div className="flex flex-col text-center md:text-left">
              <div className="flex justify-center md:justify-start font-['Jomolhari'] gap-4 md:gap-6">
                <a href="/" className="hover:text-red-400 transition-colors">Beranda</a>
                <a href="/artikel" className="hover:text-red-400 transition-colors">Artikel</a>
              </div>
              <div className="flex justify-center md:justify-start font-['Jomolhari'] gap-4 md:gap-6 mt-2">
                <a href="/tentang" className="hover:text-red-400 transition-colors">Tentang</a>
                <a href="/rekrutmen" className="hover:text-red-400 transition-colors">Rekrutmen</a>
              </div>
            </div>

            <div className="hidden md:block h-24 w-px bg-gray-600"></div>

            <div className="text-center md:text-left">
              <h3 className="font-['Jomolhari'] mb-3 md:mb-4 text-sm md:text-base">Media Sosial</h3>
              <div className="flex justify-center md:justify-start gap-4">
                <a href="#"><Instagram size={20} className="md:w-6 md:h-6" /></a>
                <a href="#"><Facebook size={20} className="md:w-6 md:h-6" /></a>
              </div>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}
