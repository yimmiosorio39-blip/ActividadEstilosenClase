import { useState } from 'react';
import './estilos.css';


function Registro({ agregarUsuario }) {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");

  const manejarRegistro = () => {
    const nuevoUsuario = {
      nombre,
      correo,
      contraseña,
    };

    agregarUsuario(nuevoUsuario);

    setNombre("");
    setCorreo("");
    setContraseña("");
  };

  return (
    <div className="contenedor">
      <div className="tarjeta">

        <h2>Registro de Usuario</h2>

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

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

        <button onClick={manejarRegistro}>
          Registrarse
        </button>

      </div>
    </div>
  );
}

export default Registro;