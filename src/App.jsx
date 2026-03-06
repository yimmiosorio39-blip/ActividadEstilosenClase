import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from 'react';
import Navbar from "./componentes/NavBar";
import Login from "./componentes/Login";
import Registro from "./componentes/Registro";
import TablaUsuarios from "./componentes/TablaUsuarios";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  const agregarUsuario = (nuevoUsuario) => {
    setUsuarios([...usuarios, nuevoUsuario]);
  };

  return (
        <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro agregarUsuario={agregarUsuario} />} />
        <Route path="/usuarios" element={<TablaUsuarios usuarios={usuarios} />} />
      </Routes>

    </BrowserRouter>
       
    
  );
}

export default App;
