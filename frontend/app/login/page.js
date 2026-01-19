"use client";

import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div style={{ padding: 40 }}>
      <h2>Login Cliente</h2>

      <input
        placeholder="Correo"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Contraseña"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button>Iniciar sesión</button>
    </div>
  );
}
