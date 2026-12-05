
import { NavLink, Outlet } from "react-router-dom";

const menus = [
  { name: "Beranda", path: "/customer", icon: "⌂", end: true },
  { name: "Layanan Laundry", path: "/customer/services", icon: "♧" },
  { name: "Pesan Laundry", path: "/customer/order", icon: "＋" },
  { name: "Status Pesanan", path: "/customer/status", icon: "◷" },
  { name: "Pembayaran", path: "/customer/payment", icon: "▤" },
  { name: "Riwayat Pesanan", path: "/customer/history", icon: "▣" },
];

export default function CustomerLayout() {
  return (
    <div className="min-h-screen bg-[#FFFAFC]">
      <aside className="fixed left-0 top-0 z-20 flex h-screen w-64 flex-col border-r border-[#F3E3E9] bg-[#FFFDFE] p-6 shadow-sm">
        <div className="mb-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7E3EA] text-2xl text-[#A87589]">
              ♡
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                Laundry App
              </h1>
              <p className="text-xs text-[#B77F94]">Fresh & Clean</p>
            </div>
          </div>

          <div className="mt-7 rounded-xl border border-[#F5E5EB] bg-[#FFF7FA] p-4">
            <p className="text-sm font-semibold text-[#98677A]">
              Customer Panel
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Selamat datang di Laundry App
            </p>
          </div>
        </div>

        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
          Menu Utama
        </p>

        <nav className="flex-1 space-y-2">
          {menus.map((menu) => (
            <NavLink
              key={menu.path}
              to={menu.path}
              end={menu.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#F7E3EA] text-[#895B6E]"
                    : "text-slate-600 hover:bg-[#FFF1F5] hover:text-[#98677A]"
                }`
              }
            >
              <span className="w-6 text-center text-lg text-[#B77F94]">
                {menu.icon}
              </span>
              {menu.name}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 rounded-xl border border-[#F3E3E9] bg-[#FFF7FA] p-4">
          <p className="text-sm font-semibold text-slate-700">
            Laundry lebih praktis!
          </p>
          <p className="mt-1 text-xs leading-relaxed text-gray-500">
            Pakaian bersih, wangi, dan siap digunakan.
          </p>
        </div>
      </aside>

      <main className="ml-64 min-h-screen p-6 md:p-8">
        <div className="mx-auto max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
