import TablaRegistros from "../components/TablaRegistros";

function Registros({ registros, cargando, onEliminar }) {
  if (cargando) {
    return <p style={{ textAlign: "center", marginTop: "2rem" }}>Cargando...</p>;
  }

  return <TablaRegistros registros={registros} onEliminar={onEliminar} />;
}

export default Registros;