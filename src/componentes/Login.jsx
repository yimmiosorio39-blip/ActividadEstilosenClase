
import { useState } from 'react'
import './estilos.css';

function Login() {

  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();

    console.log("Correo:", correo);
    console.log("Contraseña:", contraseña);
  };

  return (
    <div className="contenedor">
      <form className="card" onSubmit={manejarSubmit}>

        <h2>Iniciar Sesión</h2>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
        />

        <button type="submit">Ingresar</button>

      </form>
    </div>
  );
}

export default Login;