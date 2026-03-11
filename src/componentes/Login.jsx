
import { useState } from 'react'
import './estilos.css';

function Login() {

  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");

  const manejarLogin = () => {

    console.log("Correo:", correo);
    console.log("Contraseña:", contraseña);

  };

  return (
    <div className="contenedor">
      <div className="card">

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

        <button onClick={manejarLogin}>
          Ingresar
        </button>

      </div>
    </div>
  );
}

export default Login;