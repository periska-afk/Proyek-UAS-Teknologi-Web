
import NavbarLomba from "../components/NavbarLomba";
import { useEffect, useRef, useState } from "react";

const API = "http://127.0.0.1:8000/api";
const BASE_URL = "http://127.0.0.1:8000";

export default function PendaftaranPage() {
  const [pendaftaran, setPendaftaran] = useState({});
  const [kategori, setKategori] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    nama_peserta: "",
    email: "",
    no_hp: "",
    asal_sekolah: "",
    kelas: "",
    kategori_lomba_id: "",
    file_karya: null,
  });

  // AMBIL KATEGORI LOMBA
  const getKategori = async () => {
    try {
      const response = await fetch(`${API}/kategori-lomba`);
      const result = await response.json();

      if (!response.ok) throw new Error("Gagal mengambil kategori");

      setKategori(result.data || []);
    } catch (error) {
      setMessage(error.message);
    }
  };

  // AMBIL DATA PENDAFTARAN
  const getPendaftaran = async () => {
    try {
      const response = await fetch(
        `${API}/pendaftaran-lomba?keyword=${encodeURIComponent(search)}&page=${page}`
      );

      const result = await response.json();

      if (!response.ok) throw new Error("Gagal mengambil data");

      setPendaftaran(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    getKategori();
  }, []);

  useEffect(() => {
    getPendaftaran();
  }, [search, page]);

  // SIMPAN PENDAFTARAN
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const data = new FormData();

    Object.keys(form).forEach((key) => {
      if (form[key] !== null) {
        data.append(key, form[key]);
      }
    });

    try {
      const response = await fetch(`${API}/pendaftaran-lomba`, {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        const errors = result.errors
          ? Object.values(result.errors).flat().join(", ")
          : result.message;

        throw new Error(errors || "Gagal menyimpan pendaftaran");
      }

      setMessage("Pendaftaran lomba berhasil disimpan!");

      setForm({
        nama_peserta: "",
        email: "",
        no_hp: "",
        asal_sekolah: "",
        kelas: "",
        kategori_lomba_id: "",
        file_karya: null,
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setPage(1);

      await fetch(
        `${API}/pendaftaran-lomba?keyword=${encodeURIComponent(search)}&page=1`
      )
        .then((res) => res.json())
        .then((result) => setPendaftaran(result));

    } catch (error) {
      setMessage("Gagal menyimpan: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 13px",
    border: "1px solid #d1d5db",
    borderRadius: "7px",
    fontSize: "14px",
    boxSizing: "border-box",
    outlineColor: "#2563eb",
    backgroundColor: "#fff",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "7px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
  };

  const buttonStyle = {
    padding: "10px 20px",
    border: "none",
    borderRadius: "7px",
    backgroundColor: "#2563eb",
    color: "white",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  };

  const cellStyle = {
    padding: "12px",
    textAlign: "left",
    borderBottom: "1px solid #e5e7eb",
    color: "#374151",
  };

  return (
    <>
      <NavbarLomba />

      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f3f6fb",
          padding: "35px 25px",
          fontFamily: "Arial, sans-serif",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: "1150px", margin: "auto" }}>
          <h1 style={{ color: "#1e293b", marginBottom: "8px" }}>
            Pendaftaran Lomba IT
          </h1>

          <p style={{ color: "#64748b", marginBottom: "25px" }}>
            Formulir pendaftaran kompetisi IT untuk peserta SMA/SMK.
          </p>

          <div
            style={{
              backgroundColor: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
              marginBottom: "30px",
            }}
          >
            <h2 style={{ color: "#1e293b", marginTop: 0 }}>
              Formulir Peserta
            </h2>

            <form onSubmit={handleSubmit}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                  gap: "18px",
                }}
              >
                <div>
                  <label style={labelStyle}>Nama Lengkap</label>
                  <input
                    style={inputStyle}
                    placeholder="Masukkan nama peserta"
                    value={form.nama_peserta}
                    onChange={(e) =>
                      setForm({ ...form, nama_peserta: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    type="email"
                    style={inputStyle}
                    placeholder="Masukkan email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <label style={labelStyle}>Nomor HP</label>
                  <input
                    style={inputStyle}
                    placeholder="Masukkan nomor HP"
                    value={form.no_hp}
                    onChange={(e) =>
                      setForm({ ...form, no_hp: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <label style={labelStyle}>Asal Sekolah</label>
                  <input
                    style={inputStyle}
                    placeholder="Nama SMA/SMK"
                    value={form.asal_sekolah}
                    onChange={(e) =>
                      setForm({ ...form, asal_sekolah: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <label style={labelStyle}>Kelas</label>
                  <select
                    style={inputStyle}
                    value={form.kelas}
                    onChange={(e) =>
                      setForm({ ...form, kelas: e.target.value })
                    }
                    required
                  >
                    <option value="">Pilih Kelas</option>
                    <option value="X">Kelas X</option>
                    <option value="XI">Kelas XI</option>
                    <option value="XII">Kelas XII</option>
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>Kategori Lomba</label>
                  <select
                    style={inputStyle}
                    value={form.kategori_lomba_id}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        kategori_lomba_id: e.target.value,
                      })
                    }
                    required
                  >
                    <option value="">Pilih Kategori Lomba</option>
                    {kategori.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.nama_kategori}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={labelStyle}>Upload File Karya</label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.zip,.mp4"
                    style={inputStyle}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        file_karya: e.target.files[0] || null,
                      })
                    }
                    required
                  />
                  <small style={{ color: "#64748b" }}>
                    Format PDF, JPG, PNG, ZIP, atau MP4. Maksimal 20 MB.
                  </small>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  ...buttonStyle,
                  marginTop: "20px",
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading ? "Menyimpan..." : "Daftar Sekarang"}
              </button>
            </form>

            {message && (
              <p
                style={{
                  marginTop: "15px",
                  color: message.startsWith("Gagal") ? "#dc2626" : "#15803d",
                  fontWeight: "600",
                  overflowWrap: "anywhere",
                }}
              >
                {message}
              </p>
            )}
          </div>

          <div
            style={{
              backgroundColor: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
            }}
          >
            <h2 style={{ color: "#1e293b", marginTop: 0 }}>
              Data Peserta Lomba
            </h2>

            <input
              style={{
                ...inputStyle,
                maxWidth: "350px",
                marginBottom: "18px",
              }}
              placeholder="Cari nama atau asal sekolah..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />

            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: "850px",
                  fontSize: "14px",
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: "#eff6ff" }}>
                    {[
                      "Nama Peserta",
                      "Asal Sekolah",
                      "Kelas",
                      "Email",
                      "No HP",
                      "Kategori",
                      "File Karya",
                    ].map((heading) => (
                      <th
                        key={heading}
                        style={{
                          padding: "13px",
                          textAlign: "left",
                          color: "#1e40af",
                          borderBottom: "1px solid #dbeafe",
                        }}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {(pendaftaran.data || []).length > 0 ? (
                    pendaftaran.data.map((item) => (
                      <tr key={item.id}>
                        <td style={cellStyle}>{item.nama_peserta}</td>
                        <td style={cellStyle}>{item.asal_sekolah}</td>
                        <td style={cellStyle}>{item.kelas}</td>
                        <td style={cellStyle}>{item.email}</td>
                        <td style={cellStyle}>{item.no_hp}</td>
                        <td style={cellStyle}>
                          {item.kategori_lomba?.nama_kategori || "-"}
                        </td>
                        <td style={cellStyle}>
                          {item.file_karya ? (
                            <a
                              href={`${BASE_URL}/storage/${item.file_karya}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Lihat File
                            </a>
                          ) : (
                            "-"
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="7"
                        style={{
                          ...cellStyle,
                          textAlign: "center",
                          color: "#64748b",
                        }}
                      >
                        Tidak ada data peserta.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
                marginTop: "20px",
              }}
            >
              <button
                style={{
                  ...buttonStyle,
                  backgroundColor: pendaftaran.prev_page_url
                    ? "#2563eb"
                    : "#94a3b8",
                }}
                disabled={!pendaftaran.prev_page_url}
                onClick={() => setPage(page - 1)}
              >
                Sebelumnya
              </button>

              <span style={{ color: "#475569", fontSize: "14px" }}>
                Halaman {pendaftaran.current_page || 1} dari{" "}
                {pendaftaran.last_page || 1}
              </span>

              <button
                style={{
                  ...buttonStyle,
                  backgroundColor: pendaftaran.next_page_url
                    ? "#2563eb"
                    : "#94a3b8",
                }}
                disabled={!pendaftaran.next_page_url}
                onClick={() => setPage(page + 1)}
              >
                Berikutnya
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
