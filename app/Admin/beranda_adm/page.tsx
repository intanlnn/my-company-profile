"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

type PopupType = "visi" | "misi" | "sejarah" | null;

export default function BerandaAdm() {
  const router = useRouter();
  const [checkedAuth, setCheckedAuth] = useState(false); // ✅ penting
  const [openPopup, setOpenPopup] = useState<PopupType>(null);
  const [visiText, setVisiText] = useState("");
  const [misiText, setMisiText] = useState("");
  const [sejarahText, setSejarahText] = useState("");
  const [tempText, setTempText] = useState("");

  const defaultText =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

  // ✅ Cek token dengan aman (tidak menyebabkan redirect loop)
  useEffect(() => {
    if (typeof window === "undefined") return; // pastikan kode hanya jalan di client

    const cookies = document.cookie.split("; ").find(row => row.startsWith("token="));
    const token = cookies ? cookies.split("=")[1] : null;

    if (!token) {
      router.replace("/admin"); // redirect ke login
    } else {
      loadData();
      setCheckedAuth(true);
    }
  }, [router]);

  const loadData = () => {
    setVisiText(localStorage.getItem("company-visi") || defaultText);
    setMisiText(localStorage.getItem("company-misi") || defaultText);
    setSejarahText(localStorage.getItem("company-sejarah") || defaultText);
  };

  const handleEdit = (type: PopupType) => {
    setOpenPopup(type);
    if (type === "visi") setTempText(visiText);
    if (type === "misi") setTempText(misiText);
    if (type === "sejarah") setTempText(sejarahText);
  };

  const handleSave = () => {
    if (openPopup === "visi") {
      localStorage.setItem("company-visi", tempText);
      setVisiText(tempText);
    } else if (openPopup === "misi") {
      localStorage.setItem("company-misi", tempText);
      setMisiText(tempText);
    } else if (openPopup === "sejarah") {
      localStorage.setItem("company-sejarah", tempText);
      setSejarahText(tempText);
    }
    setOpenPopup(null);
    setTempText("");
  };

  const handleCancel = () => {
    setOpenPopup(null);
    setTempText("");
  };

  const handleLogout = () => {
    document.cookie = "token=; path=/; max-age=0"; // hapus token
    router.replace("/admin");
  };

  // ✅ Jangan render halaman sampai auth sudah dicek
  if (!checkedAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "rgba(61,61,61,0.8)" }}>
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 font-['Jomolhari']" style={{ backgroundColor: "rgba(61,61,61,0.8)" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8 mt-4 bg-[#3D3D3D]/80 p-4 rounded-lg shadow-md border border-gray-600">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 flex items-center justify-center overflow-hidden rounded-lg">
            <Image src="/logo.png" alt="Logo" width={48} height={48} className="object-contain" />
          </div>
          <h1 className="text-white text-2xl font-bold">PT SATRIA SECURITY NUSANTARA PERTAMA</h1>
        </div>
        <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
          Logout
        </button>
      </div>

      {/* Body */}
      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-64 flex flex-col gap-2">
          <button className="bg-red-800/40 text-white px-6 py-4 rounded-4xl flex items-center gap-4 hover:bg-red-800 transition">
            <Image src="/icons/dashboard.png" alt="Beranda" width={40} height={40} />
            <span className="text-lg font-bold">Beranda</span>
          </button>
          <button className="bg-gray-700 text-white px-6 py-4 rounded-4xl flex items-center gap-4 hover:bg-gray-600 transition">
            <Image src="/icons/artikel.png" alt="Artikel" width={35} height={35} />
            <span className="text-lg font-bold">Artikel</span>
          </button>
          <button className="bg-gray-700 text-white px-6 py-4 rounded-4xl flex items-center gap-4 hover:bg-gray-600 transition">
            <Image src="/icons/pendaftar.png" alt="Pendaftar" width={35} height={35} />
            <span className="text-lg font-bold">Pendaftar</span>
          </button>
        </div>

        {/* Konten */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-red-800/40 rounded-3xl p-6 shadow-xl relative">
              <button onClick={() => handleEdit("visi")} className="absolute top-4 right-4 p-2 hover:opacity-80">
                <Image src="/icons/edit.png" alt="Edit" width={22} height={22} />
              </button>
              <h2 className="text-white text-2xl font-bold mb-4 text-center">VISI</h2>
              <p className="text-white text-justify leading-relaxed">{visiText}</p>
            </div>

            <div className="bg-red-800/40 rounded-3xl p-6 shadow-xl relative">
              <button onClick={() => handleEdit("misi")} className="absolute top-4 right-4 p-2 hover:opacity-80">
                <Image src="/icons/edit.png" alt="Edit" width={22} height={22} />
              </button>
              <h2 className="text-white text-2xl font-bold mb-4 text-center">MISI</h2>
              <p className="text-white text-justify leading-relaxed">{misiText}</p>
            </div>
          </div>

          <div className="bg-red-800/40 rounded-3xl p-6 shadow-xl relative">
            <button onClick={() => handleEdit("sejarah")} className="absolute top-4 right-4 p-2 hover:opacity-80">
              <Image src="/icons/edit.png" alt="Edit" width={22} height={22} />
            </button>
            <h2 className="text-white text-2xl font-bold mb-4 text-center">SEJARAH</h2>
            <p className="text-white text-justify leading-relaxed">{sejarahText}</p>
          </div>
        </div>
      </div>

      {/* Popup */}
      {openPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl p-6 w-full max-w-2xl shadow-2xl">
            <h2 className="text-white text-2xl font-bold mb-4 uppercase">Edit {openPopup}</h2>
            <textarea
              className="w-full h-64 p-4 rounded-lg bg-gray-700 text-white border-2 border-gray-600 focus:border-red-500 resize-none"
              value={tempText}
              onChange={(e) => setTempText(e.target.value)}
            />
            <div className="flex justify-end gap-3 mt-6">
              <button className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700" onClick={handleCancel}>
                Batal
              </button>
              <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700" onClick={handleSave}>
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
