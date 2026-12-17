import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import ProdiForm from "./ProdiForm";
import ProdiList from "./ProdiList";
import LoginForm from "./LoginForm";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function ProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [editingProdi, setEditingProdi] = useState(null);

  useEffect(() => {
    api
      .get("/prodi")
      .then((res) => setProdi(res.data)) // GET /prodi mengembalikan array langsung
      .catch(() => setError("Gagal memuat data program studi"))
      .finally(() => setLoading(false));
  }, []);

  function handleApiError(err, defaultMessage) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setEditingProdi(null);
      alert("Sesi Anda telah berakhir (401). Silakan login ulang.");
      return;
    }
    const serverMessage = err.response?.data?.message || err.response?.data?.error;
    alert(serverMessage || defaultMessage);
  }

  async function handleTambah(prodiBaru) {
    try {
      const res = await api.post("/prodi", prodiBaru);
      setProdi((prev) => [...prev, res.data]);
    } catch (err) {
      handleApiError(err, "Gagal menambah program studi");
    }
  }

  async function handleUpdate(id, dataBaru) {
    try {
      const res = await api.put(`/prodi/${id}`, dataBaru);
      setProdi((prev) =>
        prev.map((item) => (item._id === id ? res.data : item))
      );
      setEditingProdi(null);
    } catch (err) {
      handleApiError(err, "Gagal memperbarui program studi");
    }
  }

  async function handleHapus(item) {
    const konfirmasi = window.confirm(
      `Apakah Anda yakin ingin menghapus program studi "${item.nama}"?`
    );
    if (!konfirmasi) return;

    try {
      await api.delete(`/prodi/${item._id}`);
      setProdi((prev) => prev.filter((p) => p._id !== item._id));

      if (editingProdi && editingProdi._id === item._id) {
        setEditingProdi(null);
      }
    } catch (err) {
      handleApiError(err, "Gagal menghapus program studi");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setEditingProdi(null);
  }

  return (
    <>
      {isLoggedIn ? (
        <>
          <ProdiForm
            onTambah={handleTambah}
            onUpdate={handleUpdate}
            editingData={editingProdi}
            onBatalEdit={() => setEditingProdi(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <ProdiList
          prodi={prodi}
          isLoggedIn={isLoggedIn}
          onEdit={(item) => setEditingProdi(item)}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

export default ProdiPage;