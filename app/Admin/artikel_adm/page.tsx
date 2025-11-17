"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface Artikel {
  id: number;
  judul: string;
  tanggal: string;
  penulis: string;
}

export default function ArtikelAdm() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);

  const [articles, setArticles] = useState<Artikel[]>([]);
  const [editingArtikel, setEditingArtikel] = useState<Artikel | null>(null);

  const [formData, setFormData] = useState({
    judul: "",
    tanggal: "",
    penulis: "",
  });

  const [isAdding, setIsAdding] = useState(false);

  // ================ AUTH FIX ==================
  useEffect(() => {
    if (typeof window === "undefined") return;

    const cookies = document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="));

    const token = cookies ? cookies.split("=")[1] : null;

    // Jika tidak ada token => redirect ke /admin (login)
    if (!token) {
      router.replace("/admin");
      return;
    }

    setAuthChecked(true);
  }, [router]);

  const handleLogout = () => {
    document.cookie = "token=; path=/; max-age=0";
    router.replace("/admin");
  };

  // ================ FORM ==================
  const handleChange = (e: any) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const openAddForm = () => {
    setIsAdding(true);
    setFormData({ judul: "", tanggal: "", penulis: "" });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (isAdding) {
      const newArtikel = {
        id: articles.length + 1,
        ...formData,
      };
      setArticles((prev) => [...prev, newArtikel]);
      setIsAdding(false);
      return;
    }

    if (editingArtikel) {
      setArticles((prev) =>
        prev.map((a) => (a.id === editingArtikel.id ? { ...a, ...formData } : a))
      );
      setEditingArtikel(null);
    }
  };

  const handleCancel = () => {
    setEditingArtikel(null);
    setIsAdding(false);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#3D3D3D]/80">
        <p className="text-white text-xl">Memeriksa akses...</p>
      </div>
    );
  }

  // ============================================
  // =============== PAGE RENDER =================
  // ============================================

  return (
    <div
      className="min-h-screen p-6 font-['Jomolhari']"
      style={{ backgroundColor: "rgba(61,61,61,0.8)" }}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8 mt-4 bg-[#3D3D3D]/80 p-4 rounded-lg shadow-md border border-gray-600">
        <div className="flex items-center gap-4">
          <Image src="/logo.png" alt="Logo" width={48} height={48} />
          <h1 className="text-white text-2xl font-bold">
            PT SATRIA SECURITY NUSANTARA PERTAMA
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-6">
        {/* SIDEBAR */}
        <div className="w-64 flex flex-col gap-2">
          <button
            className="bg-gray-700 text-white px-6 py-4 rounded-4xl flex items-center gap-4 hover:bg-gray-600 transition"
            onClick={() => router.push("/Admin/beranda")}
          >
            <Image src="/icons/dashboard.png" width={40} height={40} alt="Beranda" />
            <span className="text-lg font-bold">Beranda</span>
          </button>

          <button className="bg-red-800/40 text-white px-6 py-4 rounded-4xl flex items-center gap-4 hover:bg-red-800 transition">
            <Image src="/icons/artikel.png" width={35} height={35} alt="Artikel" />
            <span className="text-lg font-bold">Artikel</span>
          </button>

          <button
            className="bg-gray-700 text-white px-6 py-4 rounded-4xl flex items-center gap-4 hover:bg-gray-600 transition"
            onClick={() => router.push("/Admin/pendaftar")}
          >
            <Image src="/icons/pendaftar.png" width={35} height={35} alt="Pendaftar" />
            <span className="text-lg font-bold">Pendaftar</span>
          </button>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="bg-[#E43636] text-white px-6 py-4 w-60 rounded-3xl shadow-md mx-auto text-center border border-blue-400">
            <h2 className="font-bold text-xl">Jumlah Berita</h2>
            <p className="text-3xl font-bold">{articles.length}</p>
          </div>

          <div className="flex justify-end px-4">
            <button
              onClick={openAddForm}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              <Image src="/icons/add.png" width={22} height={22} alt="Tambah" />
              Tambah Berita
            </button>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="min-w-full bg-[#3D3D3D]/50 text-white rounded-xl overflow-hidden border border-gray-600">
              <thead className="bg-[#E43636] text-white">
                <tr>
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3 text-left">Judul</th>
                  <th className="px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3">Penulis</th>
                  <th className="px-4 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((a, i) => (
                  <tr
                    key={a.id}
                    className="border-b border-gray-700 hover:bg-gray-700/30"
                  >
                    <td className="px-4 py-2 text-center">{i + 1}</td>
                    <td className="px-4 py-2">{a.judul}</td>
                    <td className="px-4 py-2 text-center">{a.tanggal}</td>
                    <td className="px-4 py-2 text-center">{a.penulis}</td>
                    <td className="px-4 py-2 text-center">
                      <button
                        onClick={() => {
                          setEditingArtikel(a);
                          setFormData(a);
                        }}
                      >
                        <Image src="/icons/edit.png" width={22} height={22} alt="Edit" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* POPUP FORM */}
      {(editingArtikel || isAdding) && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-gray-800 rounded-xl p-6 w-full max-w-lg text-white flex flex-col gap-4 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-center">
              {isAdding ? "Tambah Berita" : "Edit Berita"}
            </h2>

            <input
              type="text"
              name="judul"
              placeholder="Judul"
              value={formData.judul}
              onChange={handleChange}
              className="w-full p-3 bg-gray-700 rounded-lg border border-gray-500"
              required
            />

            <input
              type="date"
              name="tanggal"
              value={formData.tanggal}
              onChange={handleChange}
              className="w-full p-3 bg-gray-700 rounded-lg border border-gray-500"
              required
            />

            <input
              type="text"
              name="penulis"
              placeholder="Penulis"
              value={formData.penulis}
              onChange={handleChange}
              className="w-full p-3 bg-gray-700 rounded-lg border border-gray-500"
              required
            />

            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={handleCancel}
                className="px-5 py-2 rounded-lg bg-gray-600 hover:bg-gray-700"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700"
              >
                Simpan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
