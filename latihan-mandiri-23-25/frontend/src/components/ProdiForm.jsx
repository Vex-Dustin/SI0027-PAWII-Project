import { useState, useEffect } from "react";

const JENJANG_OPTIONS = ["D3", "S1", "S2"];

function validate(form) {
  const errors = {};
  if (!form.nama.trim()) errors.nama = "Nama program studi wajib diisi";
  if (!JENJANG_OPTIONS.includes(form.jenjang)) {
    errors.jenjang = "Jenjang hanya boleh D3, S1, atau S2";
  }
  return errors;
}

function ProdiForm({ onTambah, onUpdate, editingData, onBatalEdit }) {
  const [form, setForm] = useState({ nama: "", jenjang: "S1" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (editingData) {
      setForm({ nama: editingData.nama, jenjang: editingData.jenjang });
    } else {
      setForm({ nama: "", jenjang: "S1" });
    }
    setTouched({});
    setErrors({});
  }, [editingData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate({ ...form }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ nama: true, jenjang: true });
    if (Object.keys(validationErrors).length > 0) return;

    if (editingData) {
      onUpdate(editingData._id, { ...form });
    } else {
      onTambah({ ...form });
    }

    setForm({ nama: "", jenjang: "S1" });
    setTouched({});
    setErrors({});
  }

  return (
    <form className="mahasiswa-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <input
          name="nama"
          placeholder="Nama Program Studi"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nama && errors.nama && <span className="error">{errors.nama}</span>}
      </div>

      <div className="field">
        <select
          name="jenjang"
          value={form.jenjang}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="D3">D3</option>
          <option value="S1">S1</option>
          <option value="S2">S2</option>
        </select>
        {touched.jenjang && errors.jenjang && (
          <span className="error">{errors.jenjang}</span>
        )}
      </div>

      <button type="submit" disabled={Object.keys(validate(form)).length > 0}>
        {editingData ? "Simpan" : "Tambah"}
      </button>

      {editingData && (
        <button type="button" onClick={onBatalEdit}>
          Batal
        </button>
      )}
    </form>
  );
}

export default ProdiForm;