
import { useEffect, useState } from "react";
import NavbarLomba from "../components/NavbarLomba";

const API = "http://127.0.0.1:8000/api";
const BASE_URL = "http://127.0.0.1:8000";

export default function DataPeserta() {
  const [data, setData] = useState({});
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch(
      `${API}/pendaftaran-lomba?keyword=${encodeURIComponent(search)}&page=${page}`
    )
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch((error) => console.error(error));
  }, [search, page]);

  return (
    <>
      <NavbarLomba />

      <div
        style={{
          padding: "30px",
          background: "#f3f6fb",
          minHeight: "100vh",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h1>Data Peserta Lomba</h1>

        <input
          placeholder="Cari nama atau asal sekolah..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={{
            padding: "10px",
            width: "300px",
            marginBottom: "20px",
          }}
        />

        <div style={{ overflowX: "auto", background: "white" }}>
          <table
            width="100%"
            cellPadding="12"
            style={{ borderCollapse: "collapse" }}
          >
            <thead>
              <tr style={{ background: "#eff6ff" }}>
                <th>Nama</th>
                <th>Asal Sekolah</th>
                <th>Kelas</th>
                <th>Email</th>
                <th>No HP</th>
                <th>Kategori</th>
                <th>File Karya</th>
              </tr>
            </thead>

            <tbody>
              {(data.data || []).length > 0 ? (
                data.data.map((item) => (
                  <tr key={item.id}>
                    <td>{item.nama_peserta}</td>
                    <td>{item.asal_sekolah}</td>
                    <td>{item.kelas}</td>
                    <td>{item.email}</td>
                    <td>{item.no_hp}</td>
                    <td>{item.kategori_lomba?.nama_kategori || "-"}</td>
                    <td>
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
                  <td colSpan="7" style={{ textAlign: "center" }}>
                    Tidak ada data peserta.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p>
          Halaman {data.current_page || 1} dari {data.last_page || 1}
        </p>

        <button
          disabled={!data.prev_page_url}
          onClick={() => setPage(page - 1)}
        >
          Sebelumnya
        </button>

        {" "}

        <button
          disabled={!data.next_page_url}
          onClick={() => setPage(page + 1)}
        >
          Berikutnya
        </button>
      </div>
    </>
  );
}
