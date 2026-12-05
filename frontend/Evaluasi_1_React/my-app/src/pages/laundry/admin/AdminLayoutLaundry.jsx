
import { Link, Outlet, useLocation } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/admin-laundry", end: true },
  { name: "Data Laundry", path: "/admin-laundry/laundries" },
  { name: "Data Pesanan", path: "/admin-laundry/orders" },
  { name: "Detail Pesanan", path: "/admin-laundry/order-details" },
  { name: "Pembayaran", path: "/admin-laundry/payments" },
];

export default function AdminLayoutLaundry() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-[#172554] px-5 py-7 text-white shadow-xl">
        <div className="mb-10 border-b border-blue-900 pb-6">
          <h1 className="text-xl font-bold tracking-wide">Laundry App</h1>
          <p className="mt-1 text-xs font-medium tracking-widest text-blue-200">
            ADMIN PANEL
          </p>
        </div>

        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-blue-300">
          Menu Utama
        </p>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const active = item.end
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  active
                    ? "bg-blue-500 text-white shadow-lg shadow-blue-950/30"
                    : "text-blue-100 hover:bg-blue-900 hover:text-white"
                }`}
              >
                {item.name}
                {active && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-white" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 rounded-xl border border-blue-800 bg-blue-900/50 p-4">
          <p className="text-sm font-semibold">Laundry Management</p>
          <p className="mt-1 text-xs leading-relaxed text-blue-200">
            Kelola layanan dan transaksi laundry dengan mudah.
          </p>
        </div>
      </aside>

      <div className="ml-64 min-h-screen">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm">
          <div>
            <p className="text-sm font-semibold text-slate-700">
              Admin Dashboard
            </p>
            <p className="text-xs text-slate-400">
              Sistem Manajemen Laundry
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              A
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Administrator
              </p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-72px)] p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
