
import { useEffect, useState } from "react";
import apiClient from "../../../utils/apiClient";

export default function DashboardLaundry() {
  const [totalLayanan, setTotalLayanan] = useState(0);
  const [totalPesanan, setTotalPesanan] = useState(0);
  const [totalDetail, setTotalDetail] = useState(0);
  const [totalPembayaran, setTotalPembayaran] = useState(0);

  useEffect(() => {
    const getDashboardData = async () => {
      try {
        const [laundries, orders, details, payments] = await Promise.all([
          apiClient.get("/laundries"),
          apiClient.get("/orders"),
          apiClient.get("/order-details"),
          apiClient.get("/payments"),
        ]);

        setTotalLayanan(laundries.data.length);
        setTotalPesanan(orders.data.length);
        setTotalDetail(details.data.length);
        setTotalPembayaran(payments.data.reduce(
          (total, item) => total + Number(item.amount || 0), 0
        ));
      } catch (error) {
        console.error("Gagal mengambil data dashboard:", error);
      }
    };
    getDashboardData();
  }, []);

  const rupiah = (angka) => new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0,
  }).format(angka);

  const items = [
    ["Total Layanan", totalLayanan, "Layanan laundry tersedia", "border-blue-500"],
    ["Total Pesanan", totalPesanan, "Pesanan yang tercatat", "border-emerald-500"],
    ["Detail Pesanan", totalDetail, "Rincian seluruh pesanan", "border-amber-500"],
    ["Total Pembayaran", rupiah(totalPembayaran), "Akumulasi nilai pembayaran", "border-violet-500"],
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-[#172554] to-[#2563EB] p-7 text-white shadow-md md:p-9">
        <p className="text-sm text-blue-200">ADMIN PANEL / DASHBOARD</p>
        <h1 className="mt-3 text-2xl font-bold md:text-3xl">Dashboard Laundry</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-100">
          Selamat datang di halaman administrasi Laundry. Pantau layanan,
          pesanan, detail pesanan, dan pembayaran melalui halaman ini.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-bold text-slate-800">Ringkasan Data</h2>
        <p className="mt-1 text-sm text-slate-500">Informasi keseluruhan aktivitas laundry.</p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {items.map(([title, value, desc, border]) => (
            <div key={title} className={`rounded-xl border-l-4 ${border} bg-white p-6 shadow-sm transition hover:shadow-md`}>
              <p className="text-sm font-semibold text-slate-500">{title}</p>
              <h3 className="mt-4 break-words text-2xl font-bold text-slate-800">{value}</h3>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="font-semibold text-slate-800">Informasi Dashboard</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Data ringkasan diambil dari layanan, pesanan, detail pesanan,
          dan pembayaran yang tersimpan di sistem.
        </p>
      </div>
    </div>
  );
}
