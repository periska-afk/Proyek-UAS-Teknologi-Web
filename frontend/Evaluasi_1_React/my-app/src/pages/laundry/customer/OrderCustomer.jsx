
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import apiClient from "../../../utils/apiClient";

export default function OrderCustomer() {
  const [searchParams] = useSearchParams();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const initialForm = {
    customer_name: "",
    phone: "",
    address: "",
    laundry_id: searchParams.get("laundry_id") || "",
    quantity: 1,
    delivery_method: "antar-jemput",
    pickup_date: "",
  };

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    const getServices = async () => {
      try {
        const response = await apiClient.get("/laundries");
        const data = Array.isArray(response.data)
          ? response.data
          : response.data.data || [];

        setServices(data);
      } catch (err) {
        console.error(err);
        setError("Gagal mengambil layanan laundry.");
      } finally {
        setLoading(false);
      }
    };

    getServices();
  }, []);

  const getUnit = (type, name) => {
    const itemName = (name || "").toLowerCase();

    if (type === "cuci_satuan") return "potong";

    if (
      type === "barang_khusus" &&
      (itemName.includes("gaun") || itemName.includes("seprai"))
    ) {
      return "potong";
    }

    if (type === "barang_khusus") return "item";

    return "kg";
  };

  const selectedService = services.find(
    (service) =>
      String(service.laundry_id) === String(form.laundry_id)
  );

  const unit = selectedService
    ? getUnit(selectedService.service_type, selectedService.name)
    : "kg";

  const isKiloan = selectedService ? unit === "kg" : false;

  const totalPrice =
    selectedService && !isKiloan
      ? Number(selectedService.price) * Number(form.quantity)
      : 0;

  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setMessage("");
  };

  const inputClass =
    "w-full rounded-xl border border-[#F0D5DF] bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-gray-400 focus:border-[#DDA0B6] focus:ring-2 focus:ring-[#F7E3EA]";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!selectedService) {
      setError("Silakan pilih layanan laundry.");
      return;
    }

    if (!isKiloan && Number(form.quantity) < 1) {
      setError("Jumlah pesanan minimal 1.");
      return;
    }

    if (
      form.delivery_method === "antar-jemput" &&
      !form.pickup_date
    ) {
      setError("Silakan pilih tanggal penjemputan.");
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        customer_name: form.customer_name,
        phone: form.phone,
        address: form.address,
        delivery_method: form.delivery_method,
        pickup_date:
          form.delivery_method === "antar-jemput"
            ? form.pickup_date
            : null,
        laundry_id: Number(form.laundry_id),
      };

      if (!isKiloan) {
        payload.quantity = Number(form.quantity);
      }

      const response = await apiClient.post("/orders", payload);

      console.log("Pesanan berhasil:", response.data);

      setMessage("Pesanan berhasil dibuat!");

      setForm({
        ...initialForm,
        laundry_id: "",
      });
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Pesanan gagal dibuat. Silakan coba lagi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen space-y-7 pb-10">
      {/* Header */}
      <div>
        <p className="text-sm font-bold tracking-[0.18em] text-[#B77F94]">
          PEMESANAN
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          Pesan Laundry
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Isi data berikut untuk membuat pesanan laundry.
        </p>
      </div>

      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#F0D5DF] bg-[#F7E3EA] p-6 md:p-8">
        <div className="relative z-10 max-w-xl">
          <p className="text-sm font-semibold tracking-wide text-[#A87589]">
            LAUNDRY LEBIH MUDAH
          </p>

          <h2 className="mt-2 text-2xl font-bold text-slate-800">
            Pakaian Bersih, Hati Lebih Tenang
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Lengkapi informasi pesananmu dan pilih layanan
            laundry sesuai kebutuhan.
          </p>
        </div>

        <div className="pointer-events-none absolute -right-5 -top-8 text-[130px] opacity-20">
          🧺
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Data Pelanggan */}
        <section className="rounded-2xl border border-[#F3E3E9] bg-white p-5 shadow-sm md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7E3EA] text-xl">
              👤
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Data Pelanggan
              </h2>
              <p className="text-xs text-gray-500">
                Masukkan informasi diri dan alamatmu
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className={labelClass}>Nama Lengkap</label>
              <input
                type="text"
                name="customer_name"
                value={form.customer_name}
                onChange={handleChange}
                required
                className={inputClass}
                placeholder="Masukkan nama lengkap"
              />
            </div>

            <div>
              <label className={labelClass}>Nomor HP</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className={inputClass}
                placeholder="Contoh: 081234567890"
              />
            </div>

            <div>
              <label className={labelClass}>
                Alamat Lengkap
              </label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                rows="3"
                className={inputClass}
                placeholder="Masukkan alamat lengkap penjemputan atau pengantaran"
              />
            </div>
          </div>
        </section>

        {/* Pilihan Layanan */}
        <section className="rounded-2xl border border-[#F3E3E9] bg-white p-5 shadow-sm md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7E3EA] text-xl">
              🧺
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Pilihan Layanan
              </h2>
              <p className="text-xs text-gray-500">
                Tentukan jenis laundry yang kamu butuhkan
              </p>
            </div>
          </div>

          <div>
            <label className={labelClass}>
              Pilih Layanan Laundry
            </label>

            <select
              name="laundry_id"
              value={form.laundry_id}
              onChange={handleChange}
              required
              disabled={loading}
              className={inputClass}
            >
              <option value="">
                {loading
                  ? "Memuat layanan..."
                  : "Pilih layanan laundry"}
              </option>

              {services.map((service) => {
                const serviceUnit = getUnit(
                  service.service_type,
                  service.name
                );

                return (
                  <option
                    key={service.laundry_id}
                    value={service.laundry_id}
                  >
                    {service.name} - {formatPrice(service.price)}/{serviceUnit}
                    {service.service_speed
                      ? ` (${service.service_speed.replace("_", " ")})`
                      : ""}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Detail Layanan Terpilih */}
          {selectedService && (
            <div className="mt-5 rounded-2xl border border-[#F0D5DF] bg-[#FFF7FA] p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F7E3EA] text-2xl">
                  🧺
                </div>

                <div className="min-w-0">
                  <p className="font-bold text-slate-800">
                    {selectedService.name}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {selectedService.description ||
                      "Layanan laundry pilihanmu."}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#F0D5DF] pt-4">
                <div>
                  <p className="text-xs text-gray-500">
                    Harga per {unit}
                  </p>
                  <p className="mt-1 font-bold text-[#A87589]">
                    {formatPrice(selectedService.price)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Estimasi selesai
                  </p>
                  <p className="mt-1 font-semibold text-slate-700">
                    {Number(selectedService.duration) === 0
                      ? "Hari yang sama"
                      : `${selectedService.duration} hari`}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Jumlah Barang */}
          {selectedService && !isKiloan && (
            <div className="mt-5">
              <label className={labelClass}>
                {unit === "potong"
                  ? "Jumlah Pakaian (potong)"
                  : "Jumlah Barang (item)"}
              </label>

              <input
                type="number"
                name="quantity"
                min="1"
                step="1"
                value={form.quantity}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
          )}

          {selectedService && isKiloan && (
            <div className="mt-5 rounded-xl border border-[#F0D5DF] bg-[#FFF7FA] p-4">
              <p className="text-sm leading-relaxed text-[#895B6E]">
                <span className="font-bold">Informasi:</span>{" "}
                Berat pakaian akan ditimbang oleh admin setelah
                pakaian diterima. Harga akhir dihitung berdasarkan
                berat sebenarnya.
              </p>
            </div>
          )}
        </section>

        {/* Metode Pengiriman */}
        <section className="rounded-2xl border border-[#F3E3E9] bg-white p-5 shadow-sm md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7E3EA] text-xl">
              🚚
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Metode Layanan
              </h2>
              <p className="text-xs text-gray-500">
                Pilih cara menyerahkan pakaianmu
              </p>
            </div>
          </div>

          <div>
            <label className={labelClass}>
              Metode Penyerahan
            </label>

            <select
              name="delivery_method"
              value={form.delivery_method}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="antar-jemput">Antar-Jemput</option>
              <option value="datang-langsung">Datang Langsung</option>
            </select>
          </div>

          {form.delivery_method === "antar-jemput" && (
            <div className="mt-5">
              <label className={labelClass}>
                Tanggal Penjemputan
              </label>

              <input
                type="date"
                name="pickup_date"
                value={form.pickup_date}
                onChange={handleChange}
                min={new Date().toLocaleDateString("en-CA")}
                required
                className={inputClass}
              />

              <p className="mt-2 text-xs text-gray-400">
                Pilih tanggal ketika pakaian siap dijemput.
              </p>
            </div>
          )}

          {form.delivery_method === "datang-langsung" && (
            <div className="mt-5 rounded-xl bg-[#FFF7FA] p-4 text-sm text-[#895B6E]">
              Kamu memilih untuk datang langsung ke tempat laundry.
            </div>
          )}
        </section>

        {/* Ringkasan Harga */}
        <section className="rounded-2xl border border-[#F0D5DF] bg-[#F7E3EA] p-5 md:p-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl">
              🧾
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Ringkasan Pesanan
              </h2>
              <p className="text-xs text-[#895B6E]">
                Perkiraan biaya laundry
              </p>
            </div>
          </div>

          {selectedService ? (
            <>
              <div className="mt-5 space-y-3 border-b border-[#E8C5D2] pb-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-600">Layanan</span>
                  <span className="text-right font-semibold text-slate-800">
                    {selectedService.name}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-600">Harga satuan</span>
                  <span className="font-semibold text-slate-800">
                    {formatPrice(selectedService.price)}/{unit}
                  </span>
                </div>

                {!isKiloan && (
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-600">Jumlah</span>
                    <span className="font-semibold text-slate-800">
                      {form.quantity} {unit}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="font-semibold text-slate-700">
                  {isKiloan ? "Harga Akhir" : "Estimasi Total"}
                </span>

                <span className="text-right text-xl font-bold text-[#895B6E]">
                  {isKiloan
                    ? "Setelah ditimbang"
                    : formatPrice(totalPrice)}
                </span>
              </div>

              {isKiloan && (
                <p className="mt-2 text-xs text-[#895B6E]">
                  Total pembayaran akan disesuaikan dengan berat
                  pakaian setelah penimbangan.
                </p>
              )}
            </>
          ) : (
            <p className="mt-5 text-sm text-[#895B6E]">
              Pilih layanan terlebih dahulu untuk melihat ringkasan harga.
            </p>
          )}
        </section>

        {/* Pesan Error dan Berhasil */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {message && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {message}
          </div>
        )}

        {/* Tombol Submit */}
        <button
          type="submit"
          disabled={submitting || loading}
          className="w-full rounded-xl bg-[#E5AFC2] px-6 py-4 font-bold text-[#704858] shadow-sm transition hover:bg-[#DDA0B6] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Mengirim Pesanan..." : "Konfirmasi Pesanan →"}
        </button>

        <p className="text-center text-xs text-gray-400">
          Pastikan data pesanan sudah benar sebelum dikirim.
        </p>
      </form>
    </div>
  );
}
