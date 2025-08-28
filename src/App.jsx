import React, { useState, useTransition } from "react";
import "./App.css";

// ----------------- Custom Hooks -----------------
function useFormState(initial = { nama: "", email: "" }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!values.nama.trim()) newErrors.nama = "Nama wajib diisi!";
    if (!values.email.includes("@")) newErrors.email = "Email tidak valid!";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  return { values, errors, handleChange, validate, setValues };
}

function useFormStatus(isPending) {
  return isPending ? "Mengirim..." : "Daftar";
}

function useOptimistic(initial = []) {
  const [data, setData] = useState(initial);

  const addOptimistic = (item) => {
    setData((prev) => [...prev, item]);
    return new Promise((resolve) =>
      setTimeout(() => resolve(item), 1500) // simulasi API
    );
  };

  return [data, addOptimistic];
}

// ----------------- Component -----------------
export default function App() {
  const { values, errors, handleChange, validate, setValues } = useFormState();
  const [isPending, startTransition] = useTransition();
  const [peserta, addOptimistic] = useOptimistic([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newPeserta = { nama: values.nama, email: values.email };
    startTransition(() => {
      addOptimistic(newPeserta).then(() => {
        setValues({ nama: "", email: "" });
      });
    });
  };

  const buttonText = useFormStatus(isPending);

  return (
    <div className="page">
      <div className="card">
        <h2 className="title">Formulir Pendaftaran</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="nama"
              placeholder="Nama"
              value={values.nama}
              onChange={handleChange}
            />
          </div>
          {errors.nama && <p className="error">{errors.nama}</p>}

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={values.email}
              onChange={handleChange}
            />
          </div>
          {errors.email && <p className="error">{errors.email}</p>}

          <button type="submit" className="btn" disabled={isPending}>
            {buttonText}
          </button>
        </form>
      </div>

      <div className="list-card">
        <h3>Daftar Peserta</h3>
        <ul>
          {peserta.map((p, i) => (
            <li key={i}>
              <strong>{p.nama}</strong> – {p.email}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
