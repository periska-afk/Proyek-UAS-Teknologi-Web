
import { useEffect, useState } from "react";
import apiClient from "../../../utils/apiClient";

export default function LaundryList() {
  const [laundries, setLaundries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  const fetchLaundries = async () => {
    try {
      const { data } = await apiClient.get("/laundries");
      setLaundries(Array.isArray(data) ? data : data.data || []);
      setError("");
    } catch {
      setError("Gagal mengambil data laundry.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLaundries(); }, []);

  const types = {
    cuci_kering: "Cuci Kering", cuci_setrika: "Cuci Setrika",
    setrika_saja: "Setrika Saja", cuci_satuan: "Cuci Satuan",
    barang_khusus: "Barang Khusus",
  };
  const speeds = { reguler: "Reguler", express: "Express", same_day: "Same Day" };
  const colors = {
    reguler: "bg-blue-100 text-blue-800",
    express: "bg-orange-100 text-orange-800",
    same_day: "bg-emerald-100 text-emerald-800",
  };

  const getUnit = (type, name) =>
    type === "cuci_satuan" ||
    (type === "barang_khusus" && ["Gaun", "Seprai"].includes(name))
      ? "potong" : type === "barang_khusus" ? "item" : "kg";

  const filtered = laundries.filter((item) =>
    [item.name, item.description, types[item.service_type], speeds[item.service_speed]]
      .join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const handleEdit = async (item) => {
    const name = prompt("Nama layanan:", item.name);
    if (name === null) return;
    const price = prompt("Harga layanan:", item.price);
    if (price === null) return;
    const duration = prompt("Durasi (hari):", item.duration);
    if (duration === null) return;
    if (!name.trim() || price === "" || duration === "") return alert("Semua data harus diisi.");

    try {
      await apiClient.put(`/laundries/${item.laundry_id}`, { name, price, duration });
      alert("Layanan berhasil diperbarui.");
      fetchLaundries();
    } catch (err) {
      alert(err.response?.data?.message || "Gagal mengedit layanan.");
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Yakin ingin menghapus layanan "${item.name}"?`)) return;
    try {
      await apiClient.delete(`/laundries/${item.laundry_id}`);
      alert("Layanan berhasil dihapus.");
      fetchLaundries();
    } catch (err) {
      alert(err.response?.data?.message || "Layanan gagal dihapus.");
    }
  };

  const stats = [
    ["🧺", "Total Layanan", laundries.length, "bg-blue-100 text-blue-700"],
    ["👕", "Jenis Pengerjaan", new Set(laundries.map(x => x.service_type)).size, "bg-violet-100 text-violet-700"],
    ["⚡", "Kecepatan Layanan", new Set(laundries.map(x => x.service_speed).filter(Boolean)).size, "bg-emerald-100 text-emerald-700"],
  ];

  const th = "px-5 py-4 font-semibold";

  return (
    <div className="mx-auto min-h-screen max-w-7xl space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Laundry Management / Data</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-800">Data Laundry</h1>
        <p className="mt-2 text-sm text-slate-500">Kelola jenis pengerjaan, harga, dan pilihan layanan laundry.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(([icon, label, value, color]) => (
          <div key={label} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div>
              <p className="text-sm font-semibold text-slate-500">{label}</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-800">{value}</h2>
              <p className="mt-1 text-xs text-slate-400">Data tersedia</p>
            </div>
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${color}`}>{icon}</div>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:p-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Daftar Layanan Laundry</h2>
            <p className="mt-1 text-sm text-slate-500">Informasi harga dan durasi setiap layanan.</p>
          </div>
          <div className="relative w-full md:max-w-sm">
            <span className="absolute left-4 top-1/2 -translate-y-1/2">🔍</span>
            <input value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Cari nama atau jenis layanan..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" />
          </div>
        </div>

        {loading ? <p className="p-12 text-center text-sm font-medium text-blue-600">Memuat data layanan...</p>
          : error ? <p className="p-12 text-center font-medium text-red-600">{error}</p>
          : <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-[#172554] text-xs uppercase tracking-wider text-white">
                <tr>{["No", "Nama Layanan", "Jenis Pengerjaan", "Kecepatan", "Deskripsi", "Harga / Satuan", "Durasi", "Aksi"].map(x => <th key={x} className={th}>{x}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginated.length ? paginated.map((item, i) => (
                  <tr key={item.laundry_id} className="transition hover:bg-blue-50/50">
                    <td className="px-5 py-5 text-sm text-slate-500">{(currentPage - 1) * perPage + i + 1}</td>
                    <td className="px-5 py-5"><p className="font-semibold text-slate-800">{item.name}</p><p className="mt-1 text-xs text-slate-400">ID: {item.laundry_id}</p></td>
                    <td className="px-5 py-5"><span className="rounded-lg bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-800">{types[item.service_type] || "-"}</span></td>
                    <td className="px-5 py-5">{item.service_speed ? <span className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${colors[item.service_speed] || "bg-slate-100 text-slate-700"}`}>{speeds[item.service_speed] || "-"}</span> : <span className="text-sm text-slate-400">Tidak berlaku</span>}</td>
                    <td className="max-w-xs px-5 py-5 text-sm leading-relaxed text-slate-600">{item.description || "-"}</td>
                    <td className="px-5 py-5 font-bold text-slate-800">Rp{Number(item.price).toLocaleString("id-ID")}<span className="ml-1 text-xs font-normal text-slate-500">/{getUnit(item.service_type, item.name)}</span></td>
                    <td className="px-5 py-5 text-sm font-medium text-slate-600">{Number(item.duration) === 0 ? "Hari yang sama" : `${item.duration} hari`}</td>
                    <td className="px-5 py-5"><div className="flex gap-2">
                      <button onClick={() => handleEdit(item)} className="rounded-lg bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-800 transition hover:bg-blue-200">Edit</button>
                      <button onClick={() => handleDelete(item)} className="rounded-lg bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-200">Hapus</button>
                    </div></td>
                  </tr>
                )) : <tr><td colSpan="8" className="px-5 py-14 text-center text-sm text-slate-500">{search ? "Layanan tidak ditemukan." : "Belum ada data laundry."}</td></tr>}
              </tbody>
            </table>
          </div>}

        {!loading && !error && <div className="flex flex-col justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">Menampilkan <b className="text-slate-700">{paginated.length}</b> dari <b className="text-slate-700">{filtered.length}</b> layanan</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="rounded-lg bg-[#172554] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none">← Sebelumnya</button>
            <span className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-800">{totalPages ? currentPage : 0} / {totalPages}</span>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none">Berikutnya →</button>
          </div>
        </div>}

        <div className="border-t border-slate-100 px-5 py-3">
          <p className="text-xs text-slate-400">Harga dihitung berdasarkan satuan kg, potong, atau item.</p>
        </div>
      </div>
    </div>
  );
}
