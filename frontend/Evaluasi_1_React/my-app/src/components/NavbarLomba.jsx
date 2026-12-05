
import { Link } from "react-router-dom";

export default function NavbarLomba() {
  return (
    <nav
      style={{
        background: "#1e3a5f",
        padding: "18px 30px",
        display: "flex",
        gap: "25px",
        flexWrap: "wrap",
      }}
    >
      <Link to="/beranda" style={style}>
        Beranda
      </Link>

      <Link to="/jenis-lomba" style={style}>
        Jenis Lomba
      </Link>

      <Link to="/pendaftaran" style={style}>
        Pendaftaran
      </Link>

      <Link to="/data-peserta" style={style}>
        Data Peserta
      </Link>
    </nav>
  );
}

const style = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};
