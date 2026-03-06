import { useState } from 'react';
import './estilos.css';

function Registro({agregarUsuario}) {

   const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");

  const manejarSubmit = (e) => { e.preventDefault();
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
      <form className="card" onSubmit={manejarSubmit}>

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
          type="contraseña"
          placeholder="Contraseña"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
        />

        <button type="submit">Registrarse</button>

      </form>
    </div>
  );
}

export default Registro;