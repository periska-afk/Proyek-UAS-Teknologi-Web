
import { useEffect, useState } from "react";
import apiClient from "../../../utils/apiClient";

export default function PaymentList() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const getPayments = async () => {
    try {
      const response = await apiClient.get("/payments");
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
      setPayments(data);
    } catch (error) {
      console.error("Gagal mengambil data pembayaran:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPayments();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#172554]">
        Data Pembayaran
      </h1>
      <p className="mt-2 text-slate-500">
        Daftar pembayaran dari setiap pesanan pelanggan.
      </p>

      <div className="mt-8 overflow-x-auto rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
        {loading ? (
          <p className="py-6 text-center text-slate-500">Memuat data...</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#EFF6FF] text-[#172554]">
                {["No", "Nama Pelanggan", "Jumlah Pembayaran", "Metode", "Status", "Tanggal"].map((title) => (
                  <th key={title} className="whitespace-nowrap p-3 font-semibold">
                    {title}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {payments.length > 0 ? payments.map((item, index) => (
                <tr key={item.payment_id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-3 text-slate-500">{index + 1}</td>
                  <td className="whitespace-nowrap p-3 font-medium text-slate-700">
                    {item.order?.customer_name || "-"}
                  </td>
                  <td className="whitespace-nowrap p-3 font-semibold text-[#2563EB]">
                    Rp{Number(item.amount).toLocaleString("id-ID")}
                  </td>
                  <td className="p-3 text-slate-600">{item.payment_method}</td>
                  <td className="p-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.payment_status === "lunas"
                        ? "bg-green-50 text-green-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      {item.payment_status === "lunas" ? "Lunas" : "Belum Bayar"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap p-3 text-slate-600">
                    {item.payment_date || "-"}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-slate-500">
                    Belum ada data pembayaran.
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
