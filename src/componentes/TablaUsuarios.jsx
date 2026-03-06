import './estilos.css'

function TablaUsuarios({ usuarios}) {

  

  return (
    <div className="contenedor">
      <h2>Tabla de Usuarios</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default TablaUsuarios;