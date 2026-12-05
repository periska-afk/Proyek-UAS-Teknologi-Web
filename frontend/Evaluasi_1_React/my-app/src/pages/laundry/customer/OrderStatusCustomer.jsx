
import { useEffect, useState } from "react";
import apiClient from "../../../utils/apiClient";

export default function OrderStatusCustomer() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await apiClient.get("/orders");
        const data = response.data.data ?? response.data;

        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Gagal mengambil status pesanan.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "menunggu":
        return "bg-yellow-100 text-yellow-700";
      case "diproses":
        return "bg-blue-100 text-blue-700";
      case "selesai":
        return "bg-green-100 text-green-700";
      case "diambil":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7FA] p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#895B6E]">
          Status Pesanan
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Pantau perkembangan pesanan laundry kamu di sini.
        </p>
      </div>

      {loading && (
        <div className="rounded-xl border border-[#F3E3E9] bg-white p-6 text-center text-gray-500">
          Memuat status pesanan...
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
          {error}
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="rounded-xl border border-[#F3E3E9] bg-white p-8 text-center">
          <p className="font-medium text-gray-600">
            Belum ada pesanan.
          </p>
          <p className="mt-2 text-sm text-gray-400">
            Pesanan yang kamu buat akan muncul di halaman ini.
          </p>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.order_id}
              className="rounded-xl border border-[#F3E3E9] bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-semibold text-gray-800">
                  Pesanan #{order.order_id}
                </h2>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(order.status)}`}
                >
                  {order.status || "Belum diketahui"}
                </span>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <p>
                  <span className="font-medium text-gray-700">Nama:</span>{" "}
                  {order.customer_name || "-"}
                </p>

                <p>
                  <span className="font-medium text-gray-700">Tanggal:</span>{" "}
                  {order.order_date || "-"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
