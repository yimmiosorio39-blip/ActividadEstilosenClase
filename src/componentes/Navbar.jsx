import { Link } from "react-router-dom";

import './estilos.css'

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Mi Actividad</h2>

      <div className="menu">
        <Link to="/">Login</Link>
        <Link to="/registro">Registro</Link>
        <Link to="/usuarios">Usuarios</Link>
      </div>
    </nav>
  );
}

export default Navbar;