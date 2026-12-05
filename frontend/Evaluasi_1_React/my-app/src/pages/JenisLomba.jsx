import { useEffect, useState } from "react";
import NavbarLomba from "../components/NavbarLomba";

const API = "http://127.0.0.1:8000/api";

export default function JenisLomba() {
  const [kategori, setKategori] = useState([]);

  useEffect(() => {
    fetch(`${API}/kategori-lomba`)
      .then((res) => res.json())
      .then((result) => setKategori(result.data || []))
      .catch((error) => console.error(error));
  }, []);

  return (
    <>
      <NavbarLomba />

      <div style={{ padding: "30px", background: "#f3f6fb", minHeight: "100vh" }}>
        <h1>Jenis Lomba IT</h1>
        <p>Berikut jenis lomba yang tersedia.</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px"
        }}>
          {kategori.map((item) => (
            <div key={item.id} style={{
              background: "white",
              padding: "25px",
              borderRadius: "10px"
            }}>
              <h2>{item.nama_kategori}</h2>
              <p>Kategori kompetisi IT.</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}