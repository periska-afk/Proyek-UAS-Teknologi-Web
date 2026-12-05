
import { useEffect, useState } from "react";
import apiClient from "../../../utils/apiClient";

export default function OrderDetailList() {
  const [details, setDetails] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getDetails = async () => {
    try {
      const response = await apiClient.get("/order-details");
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];

      setDetails(data);
      const initial = {};
      data.forEach((item) => {
        initial[item.detail_id] = item.quantity;
      });
      setQuantities(initial);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil detail pesanan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDetails();
  }, []);

  const getUnit = (type, name) => {
    if (type === "cuci_satuan") return "potong";
    if (type === "barang_khusus")
      return ["Gaun", "Seprai"].includes(name) ? "potong" : "item";
    return "kg";
  };

  const handleSave = async (item) => {
    setError("");
    setMessage("");

    const quantity = Number(quantities[item.detail_id]);
    const unit = getUnit(item.laundry?.service_type, item.laundry?.name);

    if (!Number.isFinite(quantity) || quantity <= 0) {
      setError("Jumlah atau berat harus lebih dari 0.");
      return;
    }
    if (unit !== "kg" && !Number.isInteger(quantity)) {
      setError("Jumlah potong atau item harus berupa bilangan bulat.");
      return;
    }

    setSavingId(item.detail_id);
    try {
      await apiClient.put(`/order-details/${item.detail_id}`, { quantity });
      setMessage(`Jumlah ${item.laundry?.name || "layanan"} berhasil diperbarui.`);
      await getDetails();
    } catch (err) {
      setError(err.response?.data?.message || "Gagal memperbarui jumlah pesanan.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Laundry Management / Pesanan
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          Detail Pesanan
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Periksa jumlah pesanan dan masukkan berat sebenarnya setelah pakaian ditimbang.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {error}
        </div>
      )}
      {message && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
          {message}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-bold text-slate-800">Daftar Detail Pesanan</h2>
          <p className="mt-1 text-sm text-slate-500">
            Perbarui jumlah atau berat setiap layanan.
          </p>
        </div>

        {loading ? (
          <p className="p-10 text-center text-blue-600">Memuat data...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#172554] text-xs uppercase text-white">
                <tr>
                  {["No", "Nama Pelanggan", "Layanan", "Jumlah / Berat", "Subtotal", "Aksi"].map((x) => (
                    <th key={x} className="px-5 py-4">{x}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {details.length ? details.map((item, index) => {
                  const unit = getUnit(item.laundry?.service_type, item.laundry?.name);
                  return (
                    <tr key={item.detail_id} className="hover:bg-blue-50/50">
                      <td className="px-5 py-5 text-sm text-slate-500">{index + 1}</td>
                      <td className="px-5 py-5 font-medium text-slate-700">
                        {item.order?.customer_name || "-"}
                      </td>
                      <td className="px-5 py-5 font-semibold text-slate-800">
                        {item.laundry?.name || "-"}
                      </td>
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0.01"
                            step={unit === "kg" ? "0.01" : "1"}
                            value={quantities[item.detail_id] ?? ""}
                            onChange={(e) => setQuantities((prev) => ({
                              ...prev, [item.detail_id]: e.target.value,
                            }))}
                            className="w-24 rounded-lg border border-slate-300 p-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                          />
                          <span className="text-sm text-slate-500">{unit}</span>
                        </div>
                        {unit === "kg" && Number(item.quantity) === 0 && (
                          <p className="mt-1 text-xs text-amber-600">Belum ditimbang</p>
                        )}
                      </td>
                      <td className="px-5 py-5 font-bold text-slate-800">
                        Rp{Number(item.subtotal).toLocaleString("id-ID")}
                      </td>
                      <td className="px-5 py-5">
                        <button
                          onClick={() => handleSave(item)}
                          disabled={savingId === item.detail_id}
                          className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                        >
                          {savingId === item.detail_id ? "Menyimpan..." : "Simpan"}
                        </button>
                      </td>
                    </tr>
                  );
                }) : (
                  <tr>
                    <td colSpan="6" className="p-10 text-center text-sm text-slate-500">
                      Belum ada detail pesanan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
