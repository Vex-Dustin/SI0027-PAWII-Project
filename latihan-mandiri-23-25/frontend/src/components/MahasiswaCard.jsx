function MahasiswaCard({ mahasiswa, isLoggedIn, onEdit, onHapus }) {
  const { nama, nim } = mahasiswa;

  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>NIM: {nim}</p>

      {isLoggedIn && (
        <div className="card-actions">
          <button type="button" onClick={() => onEdit(mahasiswa)}>
            Edit
          </button>
          <button type="button" onClick={() => onHapus(mahasiswa)}>
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;