import FilaRegistro from "./FilaRegistro";
import "../styles/TablaRegistros.css";

function TablaRegistros({ registros, onEliminar }) {
  if (registros.length === 0) {
    return <p className="tabla-vacia">Aún no hay registros.</p>;
  }

  return (
    <div className="tabla-contenedor">
      <table className="tabla">
        <thead>
          <tr>
            <th>#</th>
            <th>Huésped</th>
            <th>DNI</th>
            <th>Precio</th>
            <th>Ingreso</th>
            <th>Salida</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {registros.map((registro, indice) => (
            <FilaRegistro
              key={registro.id}
              registro={registro}
              numero={indice + 1}
              onEliminar={onEliminar}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaRegistros;