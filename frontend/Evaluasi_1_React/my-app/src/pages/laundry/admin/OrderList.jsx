
import { useEffect, useState } from "react";
import apiClient from "../../../utils/apiClient";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getOrders = async () => {
    try {
      const response = await apiClient.get("/orders");
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];

      setOrders(data);
      const initialStatuses = {};
      data.forEach((item) => {
        initialStatuses[item.order_id] = item.status;
      });
      setStatuses(initialStatuses);
    } catch (err) {
      console.error("Gagal mengambil data pesanan:", err);
      setError("Gagal mengambil data pesanan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  const handleStatusChange = (id, value) => {
    setStatuses((prev) => ({ ...prev, [id]: value }));
  };

  const handleSaveStatus = async (item) => {
    setError("");
    setMessage("");
    setSavingId(item.order_id);

    try {
      await apiClient.put(`/orders/${item.order_id}`, {
        status: statuses[item.order_id],
      });
      setMessage(`Status pesanan ${item.customer_name} berhasil diperbarui.`);
      await getOrders();
    } catch (err) {
      console.error("Gagal memperbarui status:", err);
      setError(err.response?.data?.message || "Gagal memperbarui status pesanan.");
    } finally {
      setSavingId(null);
    }
  };

  const statusStyle = {
    menunggu: "bg-amber-50 text-amber-700",
    diproses: "bg-blue-50 text-blue-700",
    selesai: "bg-green-50 text-green-700",
    diambil: "bg-slate-100 text-slate-700",
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#172554]">Data Pesanan</h1>
      <p className="mt-2 text-slate-500">Daftar pesanan pelanggan laundry.</p>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>
      )}
      {message && (
        <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>
      )}

      <div className="mt-8 overflow-x-auto rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
        {loading ? (
          <p className="py-6 text-center text-slate-500">Memuat data...</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#EFF6FF] text-[#172554]">
                {["No", "Nama Pelanggan", "Nomor HP", "Tanggal Pesanan", "Total Harga", "Status", "Aksi"].map((title) => (
                  <th key={title} className="whitespace-nowrap p-3 font-semibold">{title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? orders.map((item, index) => (
                <tr key={item.order_id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-3 text-slate-500">{index + 1}</td>
                  <td className="whitespace-nowrap p-3 font-medium text-slate-700">{item.customer_name}</td>
                  <td className="p-3 text-slate-600">{item.phone}</td>
                  <td className="whitespace-nowrap p-3 text-slate-600">{item.order_date}</td>
                  <td className="whitespace-nowrap p-3 font-semibold text-[#2563EB]">
                    Rp{Number(item.total_price).toLocaleString("id-ID")}
                  </td>
                  <td className="p-3">
                    <div className="flex flex-col items-start gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[statuses[item.order_id] || item.status] || "bg-slate-100 text-slate-600"}`}>
                        {statuses[item.order_id] || item.status}
                      </span>
                      <select
                        value={statuses[item.order_id] || item.status}
                        onChange={(e) => handleStatusChange(item.order_id, e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white p-2 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="menunggu">Menunggu</option>
                        <option value="diproses">Diproses</option>
                        <option value="selesai">Selesai</option>
                        <option value="diambil">Diambil</option>
                      </select>
                    </div>
                  </td>
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => handleSaveStatus(item)}
                      disabled={savingId === item.order_id || statuses[item.order_id] === item.status}
                      className="whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {savingId === item.order_id ? "Menyimpan..." : "Simpan"}
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" className="p-6 text-center text-slate-500">
                    Belum ada data pesanan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
