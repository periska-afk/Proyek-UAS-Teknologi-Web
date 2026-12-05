
import { Link } from "react-router-dom";

export default function HomeCustomer() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold tracking-wider text-[#B77F94]">
            SELAMAT DATANG DI
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-800">
            Laundry App
          </h1>
          <p className="mt-2 text-gray-500">
            Solusi praktis untuk pakaian bersih, wangi, dan rapi.
          </p>
        </div>

        <div className="rounded-2xl border border-[#F3E3E9] bg-white px-5 py-3 shadow-sm">
          <p className="text-xs text-gray-400">LAYANAN LAUNDRY</p>
          <p className="mt-1 font-semibold text-[#A87589]">
            Clean & Fresh ♡
          </p>
        </div>
      </div>

      {/* Banner Utama */}
      <div className="relative overflow-hidden rounded-3xl border border-[#F0D5DF] bg-[#F7E3EA] p-8 shadow-sm md:p-12">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[#98677A]">
            Laundry Care for You
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-800 md:text-4xl">
            Cucian Bersih,
            <br />
            Hari Lebih Nyaman!
          </h2>

          <p className="mt-4 max-w-lg leading-relaxed text-slate-600">
            Tidak perlu repot mencuci sendiri. Pilih layanan laundry
            sesuai kebutuhanmu dan nikmati kemudahan pemesanan.
          </p>

          <Link
            to="/customer/services"
            className="mt-7 inline-flex rounded-xl bg-[#E5AFC2] px-6 py-3 font-semibold text-[#704858] shadow-sm transition hover:bg-[#DDA0B6]"
          >
            Lihat Layanan →
          </Link>
        </div>

        <div className="absolute -right-10 -top-12 h-64 w-64 rounded-full bg-white/40" />
        <div className="absolute -bottom-24 right-24 h-64 w-64 rounded-full bg-[#E9B8C9]/50" />

        <div className="absolute bottom-8 right-10 hidden text-8xl text-[#C58FA3] md:block">
          ♡
        </div>
      </div>

      {/* Keunggulan */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-800">
            Kenapa Memilih Kami?
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Kemudahan untuk memenuhi kebutuhan laundry kamu.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              icon: "🧺",
              title: "Pilihan Layanan",
              description:
                "Berbagai pilihan layanan laundry sesuai kebutuhan pakaianmu.",
            },
            {
              icon: "✨",
              title: "Pemesanan Praktis",
              description:
                "Pesan layanan laundry dengan mudah melalui aplikasi.",
            },
            {
              icon: "📋",
              title: "Pantau Pesanan",
              description:
                "Pantau perkembangan status dan riwayat pesananmu.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#F3E3E9] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7E3EA] text-2xl">
                {item.icon}
              </div>
              <h3 className="font-bold text-slate-800">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Cara Pemesanan */}
      <section className="rounded-2xl border border-[#F3E3E9] bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-xl font-bold text-slate-800">
          Cara Memesan Laundry
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Ikuti tiga langkah mudah berikut.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              number: "1",
              title: "Pilih Layanan",
              description:
                "Tentukan jenis layanan laundry yang kamu butuhkan.",
            },
            {
              number: "2",
              title: "Buat Pesanan",
              description: "Isi data diri dan informasi pemesanan.",
            },
            {
              number: "3",
              title: "Pantau Pesanan",
              description:
                "Lihat status pengerjaan dan informasi pembayaran.",
            },
          ].map((item) => (
            <div key={item.number}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7E3EA] font-bold text-[#895B6E]">
                {item.number}
              </span>
              <h3 className="mt-3 font-semibold text-slate-800">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <Link
          to="/customer/order"
          className="mt-8 inline-flex rounded-xl bg-[#E5AFC2] px-6 py-3 font-semibold text-[#704858] transition hover:bg-[#DDA0B6]"
        >
          Pesan Sekarang →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#F3E3E9] py-5 text-center text-sm text-gray-400">
        Laundry App · Pakaian Bersih, Hati Senang ♡
      </footer>
    </div>
  );
}
