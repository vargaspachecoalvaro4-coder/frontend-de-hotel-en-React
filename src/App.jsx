import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FormularioRegistro from "./components/FormularioRegistro";
import TablaRegistros from "./components/TablaRegistros";

function App() {
  const [pagina, setPagina] = useState("registrar");
  const [registros, setRegistros] = useState([]);

  const guardar = (registro) => {
    setRegistros([...registros, registro]);
    setPagina("registros");
  };

  const eliminar = (id) => {
    setRegistros(registros.filter((r) => r.id !== id));
  };

  return (
    <>
      <Header paginaActual={pagina} onNavegar={setPagina} />

      <main style={{ minHeight: "70vh" }}>
        {pagina === "inicio" && (
          <h2 style={{ textAlign: "center", marginTop: "2rem" }}>
            Bienvenido al sistema del hotel
          </h2>
        )}
        {pagina === "registrar" && <FormularioRegistro onGuardar={guardar} />}
        {pagina === "registros" && (
          <TablaRegistros registros={registros} onEliminar={eliminar} />
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;