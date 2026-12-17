import { Link, useLocation } from "react-router-dom";

function PageHeader({ judul }) {
  const location = useLocation();

  // Sesuaikan judul halaman berdasarkan rute aktif
  let judulAktif = judul || "Daftar Mahasiswa";
  if (location.pathname === "/prodi") {
    judulAktif = "Daftar Program Studi";
  } else if (location.pathname === "/tentang") {
    judulAktif = "Tentang Aplikasi";
  }

  return (
    <header className="page-header">
      <h1>{judulAktif}</h1>
      <nav>
        <Link to="/">Daftar Mahasiswa</Link>
        {" | "}
        <Link to="/prodi">Program Studi</Link>
        {" | "}
        <Link to="/tentang">Tentang</Link>
      </nav>
    </header>
  );
}

export default PageHeader;