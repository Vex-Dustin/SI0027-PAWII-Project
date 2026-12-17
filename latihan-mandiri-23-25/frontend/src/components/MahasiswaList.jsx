import MahasiswaCard from "./MahasiswaCard";

function MahasiswaList({ mahasiswa, isLoggedIn, onEdit, onHapus }) {
  if (mahasiswa.length === 0) {
    return <p className="empty">Tidak ada mahasiswa yang cocok.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {mahasiswa.map((m) => (
        <MahasiswaCard
          key={m._id}
          mahasiswa={m}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onHapus={onHapus}
        />
      ))}
    </div>
  );
}

export default MahasiswaList;