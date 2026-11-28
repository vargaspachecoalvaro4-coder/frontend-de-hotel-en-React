function Inicio({ total, onNavegar }) {
  return (
    <section style={{ textAlign: "center", marginTop: "3rem" }}>
      <h2>Bienvenido al sistema del hotel</h2>
      <p>Huéspedes registrados: {total}</p>
      <button onClick={() => onNavegar("registrar")}>Registrar huésped</button>
    </section>
  );
}

export default Inicio;