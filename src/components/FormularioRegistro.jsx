import { useState } from "react";
import "../styles/FormularioRegistro.css";

const FORM_INICIAL = {
  nombres: "",
  apellidos: "",
  dni: "",
  precio: "",
  horaIngreso: "",
  horaSalida: "",
};

function FormularioRegistro({ onGuardar }) {
  const [form, setForm] = useState(FORM_INICIAL);
  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validar = () => {
    const nuevos = {};

    if (!form.nombres.trim()) nuevos.nombres = "Ingresa los nombres";
    if (!form.apellidos.trim()) nuevos.apellidos = "Ingresa los apellidos";
    if (!/^\d{8}$/.test(form.dni)) nuevos.dni = "El DNI debe tener 8 dígitos";
    if (!form.precio || Number(form.precio) <= 0)
      nuevos.precio = "Ingresa un precio válido";
    if (!form.horaIngreso) nuevos.horaIngreso = "Ingresa la hora de ingreso";
    if (!form.horaSalida) nuevos.horaSalida = "Ingresa la hora de salida";
    if (
      form.horaIngreso &&
      form.horaSalida &&
      form.horaSalida <= form.horaIngreso
    ) {
      nuevos.horaSalida = "La salida debe ser posterior al ingreso";
    }

    setErrores(nuevos);
    return Object.keys(nuevos).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;

    onGuardar({
      ...form,
      nombres: form.nombres.trim(),
      apellidos: form.apellidos.trim(),
      precio: Number(form.precio),
      id: Date.now(),
    });

    setForm(FORM_INICIAL);
    setErrores({});
  };

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      <h2>Registrar huésped</h2>

      <div className="campo">
        <label htmlFor="nombres">Nombres</label>
        <input
          id="nombres"
          name="nombres"
          type="text"
          value={form.nombres}
          onChange={handleChange}
        />
        {errores.nombres && <span className="error">{errores.nombres}</span>}
      </div>

      <div className="campo">
        <label htmlFor="apellidos">Apellidos</label>
        <input
          id="apellidos"
          name="apellidos"
          type="text"
          value={form.apellidos}
          onChange={handleChange}
        />
        {errores.apellidos && (
          <span className="error">{errores.apellidos}</span>
        )}
      </div>

      <div className="campo">
        <label htmlFor="dni">DNI</label>
        <input
          id="dni"
          name="dni"
          type="text"
          inputMode="numeric"
          maxLength={8}
          value={form.dni}
          onChange={handleChange}
        />
        {errores.dni && <span className="error">{errores.dni}</span>}
      </div>

      <div className="campo">
        <label htmlFor="precio">Precio de la habitación (S/)</label>
        <input
          id="precio"
          name="precio"
          type="number"
          min="0"
          step="0.01"
          value={form.precio}
          onChange={handleChange}
        />
        {errores.precio && <span className="error">{errores.precio}</span>}
      </div>

      <div className="fila">
        <div className="campo">
          <label htmlFor="horaIngreso">Hora de ingreso</label>
          <input
            id="horaIngreso"
            name="horaIngreso"
            type="time"
            value={form.horaIngreso}
            onChange={handleChange}
          />
          {errores.horaIngreso && (
            <span className="error">{errores.horaIngreso}</span>
          )}
        </div>

        <div className="campo">
          <label htmlFor="horaSalida">Hora de salida</label>
          <input
            id="horaSalida"
            name="horaSalida"
            type="time"
            value={form.horaSalida}
            onChange={handleChange}
          />
          {errores.horaSalida && (
            <span className="error">{errores.horaSalida}</span>
          )}
        </div>
      </div>

      <button type="submit">Guardar registro</button>
    </form>
  );
}

export default FormularioRegistro;