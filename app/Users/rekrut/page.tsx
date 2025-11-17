"use client";
import React, { useState } from "react";
import { Instagram, Facebook } from "lucide-react";

export default function FormulirPendaftaran() {
  const [files, setFiles] = useState<Record<string, File>>({});
  const [formData, setFormData] = useState({
    nama: "",
    nik: "",
    tempatLahir: "",
    tanggalLahir: "",
    jenisKelamin: "",
    tinggi: "",
    berat: "",
    alamat: "",
    telepon: "",
    email: "",
    pendidikan: "",
    instansi: "",
  });

  // ✅ Cek file size dan tipe
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const isImage = ["image/jpeg", "image/jpg"].includes(file.type);
      const isPDF = file.type === "application/pdf";
      const maxSize = isImage ? 500 * 1024 : 2 * 1024 * 1024;

      if (!isImage && !isPDF) {
        alert("Format harus PDF, JPG, atau JPEG!");
        e.target.value = "";
        return;
      }

      if (file.size > maxSize) {
        alert(`Ukuran file terlalu besar! Maksimal ${isImage ? "500KB" : "2MB"}.`);
        e.target.value = "";
        return;
      }

      setFiles({ ...files, [field]: file });
    }
  };

  // ✅ Handle input biasa
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Validasi & submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Cek kolom kosong
    for (const key in formData) {
      if (!formData[key as keyof typeof formData]) {
        alert("Lengkapi semua data terlebih dahulu!");
        return;
      }
    }

    // Validasi email
    if (!formData.email.includes("@")) {
      alert("Email harus mengandung '@'!");
      return;
    }

    console.log("Data dikirim ke panel admin:", formData);
    console.log("File dikirim:", files);

    // Redirect ke halaman terdaftar
    window.location.href = "/terdaftar.tsx";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <div className="relative h-[400px] bg-gray-800 overflow-hidden">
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
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 top-30 z-10">
          <div className="flex flex-col items-center space-y-3">
            <div className="bg-red-800/50 px-8 py-3 inline-block">
              <h1 className="font-['Jomolhari'] text-2xl md:text-3xl tracking-wide">
                DAFTAR MENJADI BAGIAN DARI
              </h1>
            </div>
            <div className="bg-red-800/50 px-8 py-3 inline-block">
              <h1 className="font-['Jomolhari'] text-2xl md:text-3xl tracking-wide">
                PT. SATRIA SECURITY NUSANTARA PERTAMA
              </h1>
            </div>
          </div>

          <h2 className="font-['Jomolhari'] text-base md:text-lg mt-6 tracking-wide text-white max-w-3xl">
            Silakan isi data diri Anda dengan lengkap dan benar untuk mengikuti proses rekrutmen online.
          </h2>
        </div>
      </div>

      {/* FORM SECTION */}
      <div className="container mx-auto px-6 py-16">
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto bg-white border border-red-300 rounded-2xl shadow-lg p-6 space-y-5"
        >
          <h2 className="text-center text-lg font-['Jomolhari'] text-red-800 mb-2">Data Pribadi</h2>

          {/* Input satu kolom */}
          <input
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            placeholder="Nama Lengkap"
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />
          <input
            name="nik"
            value={formData.nik}
            onChange={handleChange}
            placeholder="NIK"
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />
          <input
            name="tempatLahir"
            value={formData.tempatLahir}
            onChange={handleChange}
            placeholder="Tempat Lahir"
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />
          <input
            name="tanggalLahir"
            type="date"
            value={formData.tanggalLahir}
            onChange={handleChange}
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />
          <select
            name="jenisKelamin"
            value={formData.jenisKelamin}
            onChange={handleChange}
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          >
            <option value="">Pilih Jenis Kelamin</option>
            <option>Laki-laki</option>
            <option>Perempuan</option>
          </select>
          <input
            name="tinggi"
            value={formData.tinggi}
            onChange={handleChange}
            placeholder="Tinggi Badan (cm)"
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />
          <input
            name="berat"
            value={formData.berat}
            onChange={handleChange}
            placeholder="Berat Badan (kg)"
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />
          <input
            name="alamat"
            value={formData.alamat}
            onChange={handleChange}
            placeholder="Alamat Lengkap"
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />
          <input
            name="telepon"
            value={formData.telepon}
            onChange={handleChange}
            placeholder="Nomor Telepon / WhatsApp"
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Aktif"
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />

          {/* Pendidikan */}
          <h2 className="text-center text-lg font-['Jomolhari'] text-red-800 mt-6">Data Pendidikan</h2>
          <select
            name="pendidikan"
            value={formData.pendidikan}
            onChange={handleChange}
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          >
            <option value="">Pilih Pendidikan Terakhir</option>
            <option>SMA / SMK</option>
            <option>D3</option>
            <option>S1</option>
            <option>Lainnya</option>
          </select>
          <input
            name="instansi"
            value={formData.instansi}
            onChange={handleChange}
            placeholder="Asal Instansi Pendidikan"
            className="w-full border border-red-300 rounded-md px-3 py-2"
            required
          />

          {/* Upload Dokumen */}
          <h2 className="text-center text-lg font-['Jomolhari'] text-red-800 mt-6">Upload Dokumen</h2>
          {[
            "Upload KK",
            "Upload KTP",
            "Upload Ijazah",
            "Upload Foto Diri",
            "Surat Keterangan Catatan Kepolisian (SKCK)",
            "Kartu Sehat / Riwayat Medis",
          ].map((label, i) => (
            <div key={i}>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg"
                onChange={(e) => handleFileChange(e, label)}
                required
                className="w-full border border-red-300 rounded-md px-3 py-2 file:mr-3 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-red-800 file:text-white hover:file:bg-red-700 transition"
              />
            </div>
          ))}

          {/* Tombol */}
          <div className="flex justify-center gap-4 pt-6">
            <button type="reset" className="px-8 py-2 bg-red-800 text-white rounded-full hover:bg-red-700 transition font-['Jomolhari']">
              RESET
            </button>
            <button type="submit" className="px-8 py-2 bg-red-800 text-white rounded-full hover:bg-red-700 transition font-['Jomolhari']">
              SUBMIT
            </button>
          </div>
        </form>
      </div>

      {/* FOOTER */}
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
                <a href="#" className="hover:text-red-400 transition-colors">Beranda</a>
                <a href="#" className="hover:text-red-400 transition-colors">Artikel</a>
              </div>
              <div className="flex justify-center md:justify-start font-['Jomolhari'] gap-4 md:gap-6 mt-2">
                <a href="#" className="hover:text-red-400 transition-colors">Tentang</a>
                <a href="#" className="hover:text-red-400 transition-colors">Rekrutmen</a>
              </div>
            </div>

            <div className="hidden md:block h-24 w-px bg-gray-600"></div>

            <div className="text-center md:text-left">
              <h3 className="font-['Jomolhari'] mb-3 md:mb-4 text-sm md:text-base">Media Sosial</h3>
              <div className="flex justify-center md:justify-start gap-4">
                <a href="#" className="hover:text-red-400 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="hover:text-red-400 transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
