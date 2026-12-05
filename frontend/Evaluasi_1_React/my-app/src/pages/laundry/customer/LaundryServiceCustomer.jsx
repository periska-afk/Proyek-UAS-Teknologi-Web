import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiClient from "../../../utils/apiClient";

const serviceTypes = [
  {
    value: "cuci_setrika",
    label: "Cuci Setrika",
    description: "Pakaian dicuci dan disetrika hingga bersih dan rapi.",
  },
  {
    value: "cuci_kering",
    label: "Cuci Kering",
    description: "Pakaian dicuci dan dikeringkan tanpa proses setrika.",
  },
  {
    value: "setrika_saja",
    label: "Setrika Saja",
    description: "Pakaian disetrika agar lebih rapi dan siap digunakan.",
  },
  {
    value: "cuci_satuan",
    label: "Cuci Satuan",
    description: "Layanan pencucian pakaian berdasarkan jumlah potong.",
  },
  {
    value: "barang_khusus",
    label: "Barang Khusus",
    description: "Perawatan khusus untuk selimut, boneka, gaun, dan seprai.",
  },
];

function getUnit(laundry) {
  if (laundry.service_type === "cuci_satuan") return "potong";

  if (laundry.service_type === "barang_khusus") {
    const name = (laundry.name || "").toLowerCase();

    if (name.includes("gaun") || name.includes("seprai")) {
      return "potong";
    }

    return "item";
  }

  return "kg";
}

function getServiceName(laundry) {
  const type = serviceTypes.find(
    (item) => item.value === laundry.service_type
  );

  return type?.label || laundry.name;
}

function getImageType(laundry) {
  const name = (laundry.name || "").toLowerCase();
  const type = laundry.service_type || "";

  if (name.includes("selimut")) return "selimut";
  if (name.includes("boneka")) return "boneka";
  if (name.includes("gaun")) return "gaun";
  if (name.includes("seprai")) return "seprai";

  if (type === "cuci_setrika") return "setrika";
  if (type === "cuci_kering") return "kering";
  if (type === "setrika_saja") return "setrika";
  if (type === "cuci_satuan") return "pakaian";

  return "keranjang";
}

function LaundryIllustration({ laundry }) {
  const type = getImageType(laundry);

  return (
    <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F8BBD0]">
      <svg
        viewBox="0 0 300 190"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Ilustrasi ${laundry.name}`}
      >
        <circle cx="150" cy="94" r="70" fill="#FCE4EC" />

        {type === "selimut" && (
          <>
            <rect x="75" y="70" width="150" height="78" rx="15" fill="#E875A5" />
            <path d="M75 95 Q110 65 150 95 T225 95" fill="none" stroke="#FFF0F5" strokeWidth="7" />
            <path d="M75 120 Q110 90 150 120 T225 120" fill="none" stroke="#FFF0F5" strokeWidth="7" />
            <path d="M110 70 V148 M150 70 V148 M190 70 V148" stroke="#F8BBD0" strokeWidth="4" />
            <path d="M90 148 Q150 160 210 148" fill="none" stroke="#783B55" strokeWidth="4" strokeLinecap="round" />
          </>
        )}

        {type === "boneka" && (
          <>
            <circle cx="150" cy="105" r="43" fill="#C58A66" />
            <circle cx="115" cy="70" r="22" fill="#C58A66" />
            <circle cx="185" cy="70" r="22" fill="#C58A66" />
            <circle cx="115" cy="70" r="11" fill="#F4B6CE" />
            <circle cx="185" cy="70" r="11" fill="#F4B6CE" />
            <circle cx="136" cy="98" r="5" fill="#783B55" />
            <circle cx="164" cy="98" r="5" fill="#783B55" />
            <ellipse cx="150" cy="116" rx="13" ry="10" fill="#F8BBD0" />
            <path d="M143 121 Q150 130 157 121" fill="none" stroke="#783B55" strokeWidth="3" strokeLinecap="round" />
            <circle cx="105" cy="118" r="9" fill="#F4B6CE" />
            <circle cx="195" cy="118" r="9" fill="#F4B6CE" />
          </>
        )}

        {type === "gaun" && (
          <>
            <path d="M130 55 L145 45 L155 45 L170 55 L185 145 L115 145 Z" fill="#E875A5" />
            <path d="M130 55 L150 85 L170 55" fill="#FFF0F5" />
            <path d="M150 85 V145" stroke="#FCE4EC" strokeWidth="4" />
            <path d="M120 115 Q150 105 180 115" fill="none" stroke="#F8BBD0" strokeWidth="5" />
            <path d="M140 45 Q150 60 160 45" fill="none" stroke="#783B55" strokeWidth="3" />
          </>
        )}

        {type === "seprai" && (
          <>
            <rect x="72" y="90" width="156" height="55" rx="9" fill="#E875A5" />
            <rect x="82" y="65" width="65" height="35" rx="10" fill="#FFF0F5" />
            <rect x="153" y="65" width="65" height="35" rx="10" fill="#FFF0F5" />
            <path d="M72 112 Q110 95 150 112 T228 112" fill="none" stroke="#FCE4EC" strokeWidth="5" />
            <path d="M72 145 V153 M228 145 V153" stroke="#783B55" strokeWidth="5" strokeLinecap="round" />
          </>
        )}

        {type === "setrika" && (
          <>
            <path d="M88 120 L110 75 Q118 62 135 62 H190 Q207 62 215 80 L225 120 Z" fill="#E875A5" />
            <path d="M110 75 Q120 45 160 45 H183 Q195 45 195 62" fill="none" stroke="#783B55" strokeWidth="8" strokeLinecap="round" />
            <path d="M88 120 H225" stroke="#783B55" strokeWidth="5" strokeLinecap="round" />
            <circle cx="130" cy="105" r="5" fill="#FFF0F5" />
            <circle cx="155" cy="105" r="5" fill="#FFF0F5" />
            <path d="M105 137 H210" stroke="#F8BBD0" strokeWidth="7" strokeLinecap="round" />
          </>
        )}

        {type === "kering" && (
          <>
            <rect x="91" y="49" width="118" height="110" rx="15" fill="#E875A5" />
            <rect x="105" y="65" width="90" height="78" rx="40" fill="#FFF0F5" />
            <circle cx="150" cy="104" r="30" fill="#F8BBD0" />
            <path d="M135 104 Q150 82 165 104 Q150 126 135 104" fill="#E875A5" />
            <circle cx="118" cy="55" r="4" fill="#783B55" />
            <circle cx="132" cy="55" r="4" fill="#783B55" />
          </>
        )}

        {type === "pakaian" && (
          <>
            <path d="M120 55 L140 45 H160 L180 55 L205 80 L185 99 L175 88 V145 H125 V88 L115 99 L95 80 Z" fill="#E875A5" />
            <path d="M140 45 Q150 65 160 45" fill="none" stroke="#FFF0F5" strokeWidth="5" />
            <path d="M150 67 V145" stroke="#F8BBD0" strokeWidth="4" />
          </>
        )}

        {type === "keranjang" && (
          <>
            <path d="M95 83 H205 L190 150 H110 Z" fill="#E875A5" />
            <path d="M120 82 Q150 30 180 82" fill="none" stroke="#783B55" strokeWidth="7" strokeLinecap="round" />
            <path d="M110 105 H190 M115 125 H185" stroke="#FCE4EC" strokeWidth="5" />
            <path d="M130 75 L145 50 L165 75" fill="#FFF0F5" />
          </>
        )}

        <circle cx="65" cy="55" r="6" fill="#E875A5" />
        <circle cx="235" cy="125" r="8" fill="#E875A5" />
        <path d="M55 130 Q65 120 75 130" fill="none" stroke="#FFF0F5" strokeWidth="4" strokeLinecap="round" />
        <path d="M225 55 Q235 45 245 55" fill="none" stroke="#FFF0F5" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function LaundryServiceCustomer() {
  const [laundries, setLaundries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLaundries();
  }, []);

  const fetchLaundries = async () => {
    try {
      const response = await apiClient.get("/laundries");
      setLaundries(response.data.data || response.data);
    } catch (err) {
      setError("Gagal mengambil data layanan laundry.");
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(Number(price) || 0);

  const formatDuration = (duration) => {
    if (duration === 0) return "Hari yang sama";
    if (duration === 1) return "1 hari";
    return `${duration} hari`;
  };

  return (
    <div className="min-h-screen space-y-8 bg-[#FCE4EC] px-4 py-8 text-[#783B55] sm:px-6 lg:px-8">

      {/* HEADER */}
      <div className="rounded-3xl bg-[#F8BBD0] px-6 py-10 text-center shadow-sm">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#783B55]">
          Laundry Service
        </p>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Layanan Laundry Kami
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#783B55] sm:text-base">
          Pakaian bersih dan wangi tanpa perlu repot.
          Pilih layanan laundry yang sesuai dengan kebutuhanmu.
        </p>
      </div>

      {/* JENIS LAYANAN */}
      <div>
        <h2 className="mb-4 text-xl font-bold">
          Pilihan Layanan
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceTypes.map((service) => (
            <div
              key={service.value}
              className="rounded-2xl border border-[#F4B6CE] bg-[#FFF0F5] p-5 shadow-sm"
            >
              <h3 className="font-bold text-[#783B55]">
                {service.label}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#946B7C]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* DAFTAR LAYANAN DARI DATABASE */}
      <div>
        <div className="mb-5">
          <h2 className="text-xl font-bold">
            Daftar Harga Laundry
          </h2>

          <p className="mt-1 text-sm text-[#946B7C]">
            Pilih layanan yang ingin kamu pesan.
          </p>
        </div>

        {loading && (
          <div className="rounded-2xl bg-[#FFF0F5] p-8 text-center">
            <p className="font-medium">Memuat layanan laundry...</p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl bg-[#FFF0F5] p-8 text-center">
            <p className="font-semibold text-red-600">{error}</p>
            <button
              onClick={() => {
                setLoading(true);
                setError("");
                fetchLaundries();
              }}
              className="mt-4 rounded-xl bg-[#E875A5] px-5 py-2 font-semibold text-white hover:bg-[#D94F89]"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {!loading && !error && laundries.length === 0 && (
          <div className="rounded-2xl bg-[#FFF0F5] p-8 text-center">
            <p>Belum ada layanan laundry tersedia.</p>
          </div>
        )}

        {!loading && !error && laundries.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {laundries.map((laundry) => (
              <div
                key={laundry.laundry_id}
                className="overflow-hidden rounded-3xl border border-[#F4B6CE] bg-[#FFF0F5] shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* ILUSTRASI */}
                <div className="p-4 pb-0">
                  <LaundryIllustration laundry={laundry} />
                </div>

                {/* INFORMASI LAYANAN */}
                <div className="space-y-3 p-5">
                  <div>
                    <span className="inline-block rounded-full bg-[#F8BBD0] px-3 py-1 text-xs font-semibold text-[#783B55]">
                      {getServiceName(laundry)}
                    </span>

                    <h3 className="mt-3 text-lg font-bold text-[#783B55]">
                      {laundry.name}
                    </h3>

                    <p className="mt-2 min-h-10 text-sm leading-relaxed text-[#946B7C]">
                      {laundry.description || "Layanan laundry untuk kebutuhan pakaianmu."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#F4B6CE] pt-3">
                    <div>
                      <p className="text-xs text-[#946B7C]">
                        Harga layanan
                      </p>

                      <p className="text-lg font-bold text-[#D94F89]">
                        {formatPrice(laundry.price)}
                      </p>

                      <p className="text-xs text-[#946B7C]">
                        / {getUnit(laundry)}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-[#946B7C]">
                        Estimasi
                      </p>

                      <p className="font-semibold text-[#783B55]">
                        {formatDuration(Number(laundry.duration))}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/customer/order?laundry_id=${laundry.laundry_id}`}
                    className="block w-full rounded-xl bg-[#E875A5] px-4 py-3 text-center font-semibold text-white transition duration-200 hover:bg-[#D94F89]"
                  >
                    Pesan Layanan
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}