import NavbarLomba from "../components/NavbarLomba";

export default function Beranda() {
  return (
    <>
      <NavbarLomba />

      <div style={{
        minHeight: "100vh",
        background: "#f3f6fb",
        padding: "50px",
        textAlign: "center"
      }}>
        <h1>Selamat Datang di Lomba IT</h1>

        <p>
          Kompetisi Teknologi Informasi untuk siswa SMA/SMK.
        </p>

        <h2>Asah Kreativitas dan Kemampuan Teknologi Kamu!</h2>

        <p>
          Ikuti berbagai kategori lomba:
          Web, Game, Poster, Video, dan Karya Ilmiah.
        </p>
      </div>
    </>
  );
}