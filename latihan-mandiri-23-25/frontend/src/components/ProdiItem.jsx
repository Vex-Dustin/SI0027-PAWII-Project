function ProdiItem({ prodi, isLoggedIn, onEdit, onHapus }) {
  const { nama, jenjang } = prodi;

  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>Jenjang: {jenjang}</p>

      {isLoggedIn && (
        <div className="card-actions">
          <button type="button" onClick={() => onEdit(prodi)}>
            Edit
          </button>
          <button type="button" onClick={() => onHapus(prodi)}>
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default ProdiItem;