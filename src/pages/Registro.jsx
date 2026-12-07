import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { registrarUsuario } from "../auth";

export default function Registro() {
  const { register, handleSubmit, watch } = useForm();
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(false);

  const usuario = watch("nombre") || "";
  const correo = watch("email") || "";
  const clave = watch("password") || "";

  const largoOk = clave.length > 8;
  const mayusculaOk = /[A-Z]/.test(clave);
  const numeroOk = /[0-9]/.test(clave);
  const especialOk = /[^A-Za-z0-9]/.test(clave);
  const claveValida = largoOk && mayusculaOk && numeroOk && especialOk;

  const camposVacios = (errores) => {
    let mensaje = "Completa todos los campos para registrarte.";
    if (errores.nombre) {
      mensaje = "Falta escribir tu usuario.";
    } else if (errores.email?.type === "pattern") {
      mensaje = "Escribe un correo electrónico válido.";
    } else if (errores.email) {
      mensaje = "Falta escribir tu correo.";
    } else if (errores.password) {
      mensaje = "Falta escribir tu contraseña.";
    }

    Swal.fire({
      icon: "warning",
      title: "Datos incompletos",
      text: mensaje
    });
  };

  const enviar = async (datos) => {
    if (!claveValida) {
      Swal.fire({
        icon: "warning",
        title: "Contraseña incompleta",
        html: "Tu contraseña debe tener <b>más de 8 caracteres</b>, al menos una <b>mayúscula</b>, un <b>número</b> y un <b>carácter especial</b>."
      });
      return;
    }

    const payload = {
      usuario: datos.nombre.trim(),
      correo: datos.email.trim(),
      password: datos.password
    };

    setCargando(true);
    try {
      const res = await registrarUsuario(payload);
      setCargando(false);

      if (res.ok) {
        await Swal.fire({
          icon: "success",
          title: "¡Registro exitoso!",
          html: `Usuario: <b>${payload.usuario}</b><br/>Correo: <b>${payload.correo}</b>`
        });
        navigate("/login");
      } else {
        Swal.fire({
          icon: "error",
          title: "No se pudo registrar",
          text: res.mensaje || "El correo ya existe o hubo un error."
        });
      }
    } catch {
      setCargando(false);
      Swal.fire({
        icon: "error",
        title: "Error de conexión",
        text: "Verifica que tu servidor backend esté encendido."
      });
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-4 px-3">
      <div className="row g-4 align-items-center justify-content-center w-100" style={{ maxWidth: "880px" }}>
        <div className="col-12 col-md-6">
          <div className="card shadow border-0 rounded-4 p-4">
            <h3 className="text-center fw-bold text-primary mb-1">Crear Cuenta</h3>
            <p className="text-center text-muted small mb-4">Registra tu usuario, correo y contraseña</p>

            <form onSubmit={handleSubmit(enviar, camposVacios)} noValidate>
              <div className="mb-3">
                <label className="form-label fw-semibold">Usuario</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Ej. jess_01"
                  {...register("nombre", { required: true })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Correo</label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  placeholder="correo@ejemplo.com"
                  {...register("email", {
                    required: true,
                    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                  })}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Contraseña</label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  placeholder="Ej. Contraseña!"
                  {...register("password", { required: true })}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-100 fw-semibold mb-2" disabled={cargando}>
                {cargando ? "Guardando..." : "Registrarse"}
              </button>

              <Link to="/login" className="btn btn-outline-secondary w-100">
                Ya tengo cuenta
              </Link>
            </form>
          </div>
        </div>

        <div className="col-12 col-md-6">
          <div className="bg-body-tertiary border rounded-4 p-4 small">
            <div className="fw-semibold mb-2 text-dark">Resumen y sugerencias:</div>
            <div className="text-truncate"><b>Usuario:</b> {usuario || "sin escribir (ej. jess_01)"}</div>
            <div className="text-truncate"><b>Correo:</b> {correo || "sin escribir (ej. correo@dominio.com)"}</div>
            <div className="text-truncate"><b>Contraseña:</b> {clave ? "•".repeat(clave.length) : "sin escribir"}</div>
            <hr className="my-2" />
            <div className={largoOk ? "text-success fw-semibold" : "text-danger"}>
              {largoOk ? "✓" : "✕"} Mayor a 8 caracteres (tienes {clave.length})
            </div>
            <div className={mayusculaOk ? "text-success fw-semibold" : "text-danger"}>
              {mayusculaOk ? "✓" : "✕"} Al menos una mayúscula (A-Z)
            </div>
            <div className={numeroOk ? "text-success fw-semibold" : "text-danger"}>
              {numeroOk ? "✓" : "✕"} Al menos un número (0-9)
            </div>
            <div className={especialOk ? "text-success fw-semibold" : "text-danger"}>
              {especialOk ? "✓" : "✕"} Al menos un carácter especial (!@#$%...)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}