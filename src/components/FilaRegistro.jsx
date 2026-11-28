function FilaRegistro({ registro, numero, onEliminar }) {
  return (
    <tr>
      <td>{numero}</td>
      <td>
        {registro.nombres} {registro.apellidos}
      </td>
      <td>{registro.dni}</td>
      <td>S/ {registro.precio.toFixed(2)}</td>
      <td>{registro.horaIngreso}</td>
      <td>{registro.horaSalida}</td>
      <td>
        <button className="btn-eliminar" onClick={() => onEliminar(registro.id)}>
          Eliminar
        </button>
      </td>
    </tr>
  );
}

export default FilaRegistro;