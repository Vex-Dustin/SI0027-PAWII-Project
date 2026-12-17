import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";
import ProdiPage from "./components/ProdiPage";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  // State baru untuk menyimpan data mahasiswa yang sedang diedit
  const [editingMahasiswa, setEditingMahasiswa] = useState(null);

  useEffect(() => {
    // Tambahkan limit besar (misal limit=100) agar data baru tidak "hilang" setelah reload (Petunjuk #3)
    api
      .get("/mahasiswa?limit=100")
      .then((res) => setMahasiswa(res.data.data))
      .catch(() => setError("Gagal memuat data mahasiswa"))
      .finally(() => setLoading(false));
  }, []);

  // Fungsi terpusat untuk menangani error API (termasuk 401 & pesan error dari server)
  function handleApiError(err, defaultMessage) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setEditingMahasiswa(null);
      alert("Sesi Anda telah berakhir (401). Silakan login ulang.");
      return;
    }
    const serverMessage = err.response?.data?.message || err.response?.data?.error;
    alert(serverMessage || defaultMessage);
  }

  async function handleTambah(mahasiswaBaru) {
    try {
      const res = await api.post("/mahasiswa", mahasiswaBaru);
      setMahasiswa((prev) => [...prev, res.data]);
    } catch (err) {
      handleApiError(err, "Gagal menambah data mahasiswa");
    }
  }

  // Handler baru untuk menyimpan perubahan Edit (PUT /mahasiswa/:id)
  async function handleUpdate(id, dataBaru) {
    try {
      const res = await api.put(`/mahasiswa/${id}`, dataBaru);
      setMahasiswa((prev) =>
        prev.map((m) => (m._id === id ? res.data : m))
      );
      setEditingMahasiswa(null); // Kembali ke mode Tambah
    } catch (err) {
      handleApiError(err, "Gagal memperbarui data mahasiswa");
    }
  }

  // Handler baru untuk Hapus dengan konfirmasi (DELETE /mahasiswa/:id)
  async function handleHapus(item) {
    const konfirmasi = window.confirm(
      `Apakah Anda yakin ingin menghapus data mahasiswa "${item.nama}"?`
    );
    if (!konfirmasi) return;

    try {
      await api.delete(`/mahasiswa/${item._id}`);
      // Response 204 tanpa body -> filter state menggunakan item._id
      setMahasiswa((prev) => prev.filter((m) => m._id !== item._id));

      // Jika data yang dihapus sedang dibuka di form Edit, kosongkan & kembalikan ke mode Tambah
      if (editingMahasiswa && editingMahasiswa._id === item._id) {
        setEditingMahasiswa(null);
      }
    } catch (err) {
      handleApiError(err, "Gagal menghapus data mahasiswa");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setEditingMahasiswa(null);
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    m.nama.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <MahasiswaForm
            onTambah={handleTambah}
            onUpdate={handleUpdate}
            editingData={editingMahasiswa}
            onBatalEdit={() => setEditingMahasiswa(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={(item) => setEditingMahasiswa(item)}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <PageHeader judul="Daftar Mahasiswa" />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/prodi" element={<ProdiPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;