import FormularioRegistro from "../components/FormularioRegistro";

function Registrar() {
  const guardar = (registro) => {
    console.log("Registro guardado:", registro);
  };

  return <FormularioRegistro onGuardar={guardar} />;
}

export default Registrar;