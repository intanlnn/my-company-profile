// app/pendaftar/page.tsx
export default function PendaftarPage() {
  // Data pendaftar sementara
  const pendaftar = [
    { id: 1, nama: "Andi", tanggal: "2025-11-01", notelp: "081234567890", status: "Lulus" },
    { id: 2, nama: "Budi", tanggal: "2025-11-01", notelp: "081234567891", status: "Proses" },
    { id: 3, nama: "Citra", tanggal: "2025-10-30", notelp: "081234567892", status: "Tidak Lulus" },
    { id: 4, nama: "Dewi", tanggal: "2025-10-29", notelp: "081234567893", status: "Proses" },
    { id: 5, nama: "Eka", tanggal: "2025-10-28", notelp: "081234567894", status: "Lulus" },
    { id: 6, nama: "Fajar", tanggal: "2025-10-27", notelp: "081234567895", status: "Proses" },
    { id: 7, nama: "Gita", tanggal: "2025-10-26", notelp: "081234567896", status: "Lulus" },
    { id: 8, nama: "Hendra", tanggal: "2025-10-25", notelp: "081234567897", status: "Proses" },
    { id: 9, nama: "Intan", tanggal: "2025-10-24", notelp: "081234567898", status: "Lulus" },
    { id: 10, nama: "Joko", tanggal: "2025-10-23", notelp: "081234567899", status: "Tidak Lulus" },
  ];

  const jumlahPendaftar = pendaftar.length;
  const perluVerifikasi = pendaftar.filter(p => p.status === "Proses").length;

  return (
    <div className="mt-4 flex flex-col gap-6">
      {/* Baris atas: Jumlah pendaftar & Perlu verifikasi */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="bg-[#E43636] text-white p-6 rounded-md flex-1 text-center">
          <h2 className="text-xl font-bold mb-2">Jumlah Pendaftar</h2>
          <p className="text-2xl font-semibold">{jumlahPendaftar}</p>
        </div>
        <div className="bg-[#E43636] text-white p-6 rounded-md flex-1 text-center">
          <h2 className="text-xl font-bold mb-2">Perlu Diverifikasi</h2>
          <p className="text-2xl font-semibold">{perluVerifikasi}</p>
        </div>
      </div>

      {/* Tabel pendaftar */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white text-black rounded-md overflow-hidden">
          <thead className="bg-[#E43636] text-white">
            <tr>
              <th className="px-4 py-2 text-left">No</th>
              <th className="px-4 py-2 text-left">Nama</th>
              <th className="px-4 py-2 text-left">Tanggal Daftar</th>
              <th className="px-4 py-2 text-left">No. Telp</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pendaftar.map((p, index) => (
              <tr key={p.id} className="border-b hover:bg-gray-100 transition">
                <td className="px-4 py-2">{index + 1}</td>
                <td className="px-4 py-2">{p.nama}</td>
                <td className="px-4 py-2">{p.tanggal}</td>
                <td className="px-4 py-2">{p.notelp}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded-full text-white font-semibold ${
                      p.status === "Lulus"
                        ? "bg-green-600"
                        : p.status === "Tidak Lulus"
                        ? "bg-red-600"
                        : "bg-yellow-500"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <button className="bg-[#E43636] text-white px-3 py-1 rounded-md hover:bg-red-700 transition">
                    Periksa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
