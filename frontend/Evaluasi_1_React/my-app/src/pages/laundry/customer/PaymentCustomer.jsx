
import { useEffect, useState } from "react";
import apiClient from "../../../utils/apiClient";

export default function PaymentCustomer() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [form, setForm] = useState({
    order_id: "",
    payment_method: "tunai",
  });

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await apiClient.get("/orders");
        const data = response.data.data ?? response.data;

        setOrders(Array.isArray(data) ? data : []);
      } catch (error) {
        setMessage("Gagal mengambil data pesanan.");
        setMessageType("error");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const selectedOrder = orders.find(
    (order) => String(order.order_id) === String(form.order_id)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    if (!selectedOrder) {
      setMessage("Silakan pilih pesanan terlebih dahulu.");
      setMessageType("error");
      return;
    }

    try {
      await apiClient.post("/payments", {
        order_id: selectedOrder.order_id,
        amount: selectedOrder.total_price,
        payment_method: form.payment_method,
        payment_status: "belum_bayar",
      });

      setMessage("Data pembayaran berhasil dikirim.");
      setMessageType("success");

      setForm({
        order_id: "",
        payment_method: "tunai",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Gagal mengirim data pembayaran."
      );
      setMessageType("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7FA] p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#895B6E]">
          Pembayaran
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Lengkapi informasi pembayaran pesanan laundry kamu.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-[#F3E3E9] bg-white p-6 text-center text-gray-500">
          Memuat data pesanan...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="max-w-xl space-y-5 rounded-xl border border-[#F3E3E9] bg-white p-6 shadow-sm"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Pilih Pesanan
            </label>

            <select
              value={form.order_id}
              onChange={(e) =>
                setForm({ ...form, order_id: e.target.value })
              }
              className="w-full rounded-lg border border-[#F0D5DF] bg-white p-3 text-sm outline-none focus:border-[#E5AFC2]"
              required
            >
              <option value="">-- Pilih pesanan --</option>

              {orders.map((order) => (
                <option key={order.order_id} value={order.order_id}>
                  Pesanan #{order.order_id} - {order.customer_name}
                </option>
              ))}
            </select>
          </div>

          {selectedOrder && (
            <div className="rounded-lg border border-[#F3E3E9] bg-[#FFF7FA] p-4">
              <h3 className="mb-3 font-semibold text-[#895B6E]">
                Ringkasan Pesanan
              </h3>

              <div className="space-y-2 text-sm text-gray-600">
                <p>
                  Nama: {selectedOrder.customer_name}
                </p>

                <p>
                  Nomor pesanan: #{selectedOrder.order_id}
                </p>

                <div className="flex items-center justify-between border-t border-[#F0D5DF] pt-3">
                  <span className="font-semibold text-gray-700">
                    Total Pembayaran
                  </span>

                  <span className="text-lg font-bold text-[#A87589]">
                    Rp {Number(selectedOrder.total_price || 0).toLocaleString("id-ID")}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Metode Pembayaran
            </label>

            <select
              value={form.payment_method}
              onChange={(e) =>
                setForm({ ...form, payment_method: e.target.value })
              }
              className="w-full rounded-lg border border-[#F0D5DF] bg-white p-3 text-sm outline-none focus:border-[#E5AFC2]"
            >
              <option value="tunai">Tunai</option>
              <option value="transfer">Transfer</option>
              <option value="qris">QRIS</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={orders.length === 0}
            className="w-full rounded-lg bg-[#E5AFC2] py-3 font-semibold text-white transition hover:bg-[#DDA0B6] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Kirim Pembayaran
          </button>

          {message && (
            <div
              className={`rounded-lg p-3 text-sm ${
                messageType === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {message}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
