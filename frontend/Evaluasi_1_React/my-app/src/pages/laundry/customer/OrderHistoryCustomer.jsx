
import { useEffect, useState } from "react";
import apiClient from "../../../utils/apiClient";

export default function OrderHistoryCustomer() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 5;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await apiClient.get("/orders");
        const data = response.data.data ?? response.data;
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Gagal mengambil riwayat pesanan.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const totalPages = Math.ceil(orders.length / perPage);
  const startIndex = (currentPage - 1) * perPage;
  const currentOrders = orders.slice(startIndex, startIndex + perPage);

  const paidOrders = orders.filter(
    (order) => order.payment?.payment_status === "lunas"
  ).length;

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatRupiah = (amount) =>
    `Rp ${Number(amount || 0).toLocaleString("id-ID")}`;

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "menunggu":
        return "bg-amber-100 text-amber-900 border-amber-300";
      case "diproses":
        return "bg-blue-100 text-blue-900 border-blue-300";
      case "selesai":
        return "bg-emerald-100 text-emerald-900 border-emerald-300";
      case "diambil":
        return "bg-purple-100 text-purple-900 border-purple-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7FA] px-5 py-8 md:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-bold tracking-wide text-[#895B6E]">
            CUSTOMER PANEL / RIWAYAT
          </p>

          <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
            Riwayat Pesanan
          </h1>

          <p className="mt-3 text-base leading-relaxed text-gray-700">
            Lihat perkembangan pesanan dan informasi pembayaran laundry kamu.
          </p>
        </div>

        {/* Ringkasan */}
        {!loading && !error && (
          <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#EBCBD8] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FCECF2] text-2xl">
                  🧺
                </div>

                <div>
                  <p className="text-base font-semibold text-gray-700">
                    Total Pesanan
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-gray-900">
                    {orders.length}
                    <span className="ml-2 text-base font-semibold text-gray-600">
                      Pesanan
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EBCBD8] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-2xl">
                  ✓
                </div>

                <div>
                  <p className="text-base font-semibold text-gray-700">
                    Pesanan Sudah Lunas
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-gray-900">
                    {paidOrders}
                    <span className="ml-2 text-base font-semibold text-gray-600">
                      Pesanan
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl border border-[#EBCBD8] bg-white p-12 text-center shadow-sm">
            <p className="text-base font-medium text-gray-700">
              Memuat riwayat pesanan...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-300 bg-red-50 p-5 text-base font-medium text-red-800">
            {error}
          </div>
        )}

        {/* Kosong */}
        {!loading && !error && orders.length === 0 && (
          <div className="rounded-2xl border border-[#EBCBD8] bg-white px-6 py-14 text-center shadow-sm">
            <div className="mb-5 text-6xl">🧺</div>

            <h2 className="text-xl font-bold text-gray-900">
              Belum Ada Pesanan
            </h2>

            <p className="mt-3 text-base text-gray-700">
              Pesanan laundry yang kamu buat akan muncul di halaman ini.
            </p>
          </div>
        )}

        {/* Daftar Pesanan */}
        {!loading && !error && orders.length > 0 && (
          <>
            <div className="mb-5">
              <h2 className="text-xl font-bold text-gray-900">
                Daftar Pesanan
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Berikut adalah daftar pesanan laundry kamu.
              </p>
            </div>

            <div className="space-y-5">
              {currentOrders.map((order) => {
                const isPaid =
                  order.payment?.payment_status === "lunas";

                return (
                  <div
                    key={order.order_id}
                    className="overflow-hidden rounded-2xl border border-[#EBCBD8] bg-white shadow-sm"
                  >
                    <div className="p-5 md:p-7">

                      {/* Nomor dan Status */}
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold text-gray-600">
                            NOMOR PESANAN
                          </p>

                          <h3 className="mt-1 text-2xl font-extrabold text-gray-900">
                            #{order.order_id}
                          </h3>
                        </div>

                        <div className="text-right">
                          <p className="mb-2 text-sm font-bold text-gray-600">
                            STATUS PESANAN
                          </p>

                          <span
                            className={`inline-block rounded-full border px-4 py-2 text-sm font-bold capitalize ${getStatusStyle(order.status)}`}
                          >
                            {order.status || "Belum diketahui"}
                          </span>
                        </div>
                      </div>

                      <div className="my-6 border-t border-gray-200" />

                      {/* Informasi Pesanan */}
                      <h4 className="mb-4 text-base font-bold text-gray-900">
                        Informasi Pesanan
                      </h4>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <p className="text-sm font-semibold text-gray-600">
                            Nama Pelanggan
                          </p>
                          <p className="mt-1 text-base font-bold text-gray-900">
                            {order.customer_name || "-"}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-gray-600">
                            Tanggal Pesanan
                          </p>
                          <p className="mt-1 text-base font-bold text-gray-900">
                            {formatDate(order.order_date)}
                          </p>
                        </div>
                      </div>

                      {/* Total */}
                      <div className="mt-6 rounded-xl border border-[#EBCBD8] bg-[#FFF2F6] p-5">
                        <p className="text-sm font-bold text-[#895B6E]">
                          TOTAL PEMBAYARAN
                        </p>

                        <p className="mt-2 text-2xl font-extrabold text-[#895B6E] md:text-3xl">
                          {formatRupiah(order.total_price)}
                        </p>
                      </div>

                      {/* Pembayaran */}
                      <div className="mt-6">
                        <h4 className="mb-4 text-base font-bold text-gray-900">
                          Informasi Pembayaran
                        </h4>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                            <p className="text-sm font-semibold text-gray-600">
                              Status Pembayaran
                            </p>

                            <span
                              className={`mt-3 inline-block rounded-full px-3 py-2 text-sm font-bold ${
                                isPaid
                                  ? "bg-emerald-100 text-emerald-900"
                                  : "bg-orange-100 text-orange-900"
                              }`}
                            >
                              {isPaid ? "✓ Lunas" : "Belum Bayar"}
                            </span>
                          </div>

                          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                            <p className="text-sm font-semibold text-gray-600">
                              Metode Pembayaran
                            </p>

                            <p className="mt-3 text-base font-bold capitalize text-gray-900">
                              {order.payment?.payment_method || "-"}
                            </p>
                          </div>

                          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                            <p className="text-sm font-semibold text-gray-600">
                              Tanggal Pembayaran
                            </p>

                            <p className="mt-3 text-base font-bold text-gray-900">
                              {formatDate(order.payment?.payment_date)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {orders.length > perPage && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EBCBD8] bg-white p-5">
                <p className="text-sm font-medium text-gray-700">
                  Menampilkan{" "}
                  <span className="font-bold text-gray-900">
                    {startIndex + 1}–
                    {Math.min(startIndex + perPage, orders.length)}
                  </span>{" "}
                  dari{" "}
                  <span className="font-bold text-gray-900">
                    {orders.length}
                  </span>{" "}
                  pesanan
                </p>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((page) => page - 1)
                    }
                    disabled={currentPage === 1}
                    className="rounded-lg border border-[#DDB5C5] px-4 py-2.5 text-sm font-bold text-[#895B6E] hover:bg-[#FFF2F6] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Sebelumnya
                  </button>

                  <span className="whitespace-nowrap text-sm font-bold text-gray-800">
                    {currentPage} / {totalPages}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((page) => page + 1)
                    }
                    disabled={currentPage === totalPages}
                    className="rounded-lg bg-[#DFA5BA] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#C987A2] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Selanjutnya
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
