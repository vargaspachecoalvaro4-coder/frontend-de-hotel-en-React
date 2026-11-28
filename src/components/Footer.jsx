import "../styles/Footer.css";

function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {anio} Hotel Sistema - Todos los derechos reservados</p>
    </footer>
  );
}

export default Footer;