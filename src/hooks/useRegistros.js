import { useState, useEffect } from "react";
import {
  obtenerRegistros,
  crearRegistro,
  eliminarRegistro,
} from "../services/registroService";

function useRegistros() {
  const [registros, setRegistros] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerRegistros().then((datos) => {
      setRegistros(datos);
      setCargando(false);
    });
  }, []);

  const agregar = async (registro) => {
    const nuevo = await crearRegistro(registro);
    setRegistros((prev) => [...prev, nuevo]);
  };

  const eliminar = async (id) => {
    await eliminarRegistro(id);
    setRegistros((prev) => prev.filter((r) => r.id !== id));
  };

  return { registros, cargando, agregar, eliminar };
}

export default useRegistros;