import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { loginUsuario } from "../auth";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(false);

  const recordarReglas = (motivo) => {
    Swal.fire({
      icon: "error",
      title: "Error al iniciar sesión",
      text: motivo
    });
  };

  const camposVacios = (errores) => {
    let mensaje = "No escribiste tu usuario ni tu contraseña.";
    if (errores.nombre && !errores.password) {
      mensaje = "No escribiste tu usuario.";
    } else if (!errores.nombre && errores.password) {
      mensaje = "No escribiste tu contraseña.";
    }

    recordarReglas(mensaje);
  };

  const entrar = async (datos) => {
    if (!datos.nombre?.trim() || !datos.password?.trim()) {
      camposVacios({
        nombre: !datos.nombre?.trim(),
        password: !datos.password?.trim()
      });
      return;
    }

    const payload = {
      usuario: datos.nombre.trim(),
      password: datos.password
    };

    setCargando(true);
    try {
      const res = await loginUsuario(payload);
      setCargando(false);

      if (res.ok && res.usuario) {
        const nombreMostrar = res.usuario.usuario || res.usuario.nombre || datos.nombre.trim();
        localStorage.setItem("usuario", JSON.stringify(res.usuario));

        await Swal.fire({
          icon: "success",
          title: `¡Bienvenido, ${nombreMostrar}!`,
          confirmButtonText: "Entrar"
        });

        navigate("/");
        window.location.reload();
      } else {
        recordarReglas(res.mensaje || "Usuario o contraseña incorrectos.");
      }
    } catch {
      setCargando(false);
      recordarReglas("No se pudo conectar con el servidor para verificar tu cuenta.");
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-3">
      <div className="row g-4 align-items-center justify-content-center w-100" style={{ maxWidth: "820px" }}>
        <div className="col-12 col-md-6">
          <div className="card shadow border-0 rounded-4 p-4">
            <h3 className="text-center fw-bold text-primary mb-1">Iniciar Sesión</h3>
            <p className="text-center text-muted small mb-4">Ingresa tu usuario y contraseña</p>

            <form onSubmit={handleSubmit(entrar, camposVacios)} noValidate>
              <div className="mb-3">
                <label className="form-label fw-semibold">Usuario</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Tu usuario"
                  {...register("nombre", { required: true })}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Contraseña</label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  placeholder="••••••••"
                  {...register("password", { required: true })}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-100 fw-semibold mb-2" disabled={cargando}>
                {cargando ? "Verificando..." : "Iniciar Sesion"}
              </button>

              <Link to="/registro" className="btn btn-outline-primary w-100">
                Registrarse
              </Link>
            </form>
          </div>
        </div>

        <div className="col-12 col-md-6">
          <div className="bg-body-tertiary border rounded-4 p-4 small">
            <div className="fw-semibold mb-2 text-dark">Sugerencias para tu cuenta:</div>
            <p className="text-muted mb-2">
              Usa el mismo usuario y contraseña con los que creaste tu cuenta.
            </p>
            <hr className="my-2" />
            <div className="fw-semibold mb-1 text-dark">Reglas de contraseña:</div>
            <div>• Más de 8 caracteres</div>
            <div>• Al menos una mayúscula (A-Z)</div>
            <div>• Al menos un número (0-9)</div>
            <div>• Al menos un carácter especial (!@#$%...)</div>
          </div>
        </div>
      </div>
    </div>
  );
}