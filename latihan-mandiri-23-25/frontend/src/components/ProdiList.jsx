import ProdiItem from "./ProdiItem";

function ProdiList({ prodi, isLoggedIn, onEdit, onHapus }) {
  if (prodi.length === 0) {
    return <p className="empty">Belum ada data program studi.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {prodi.map((item) => (
        <ProdiItem
          key={item._id}
          prodi={item}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onHapus={onHapus}
        />
      ))}
    </div>
  );
}

export default ProdiList;