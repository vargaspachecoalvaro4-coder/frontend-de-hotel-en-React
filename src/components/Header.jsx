import "../styles/Header.css";

const PAGINAS = [
  { id: "inicio", texto: "Inicio" },
  { id: "registrar", texto: "Registrar" },
  { id: "registros", texto: "Registros" },
];

function Header({ paginaActual, onNavegar }) {
  return (
    <header className="header">
      <h1 className="header-titulo">🏨 Hotel Sistema</h1>

      <nav className="header-nav">
        {PAGINAS.map((pagina) => (
          <button
            key={pagina.id}
            className={paginaActual === pagina.id ? "activo" : ""}
            onClick={() => onNavegar(pagina.id)}
          >
            {pagina.texto}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Header;