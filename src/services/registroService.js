const CLAVE = "registros";

function leer() {
  const datos = localStorage.getItem(CLAVE);
  return datos ? JSON.parse(datos) : [];
}

function guardar(lista) {
  localStorage.setItem(CLAVE, JSON.stringify(lista));
}

export async function obtenerRegistros() {
  return leer();
}

export async function crearRegistro(registro) {
  const nuevo = { ...registro, id: Date.now() };
  guardar([...leer(), nuevo]);
  return nuevo;
}

export async function eliminarRegistro(id) {
  guardar(leer().filter((r) => r.id !== id));
}