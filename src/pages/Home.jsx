import { NavLink } from "react-router-dom";
import Contexto from "../context/Contexto";
import { useContext } from "react";
import Swal from "sweetalert2";

const Home = () => {
    const { usuario, cerrar_sesion } = useContext(Contexto);

    const logout = () => {
        Swal.fire({
            icon: "success",
            title: "Cerrando sesion!",
            text: "Estas siendo redirigido"
        });
        cerrar_sesion();
    };

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-start gap-3 mb-4">
                <div>
                    <h1 className="mb-1">Home</h1>
                    <p className="mb-0">{usuario?.usuario || "invitado"}</p>
                </div>

                <div className="d-flex gap-2">
                    <NavLink
                        to={`/usuario/${usuario?.usuario || "invitado"}`}
                        className="btn btn-primary"
                    >
                        Ver Perfil
                    </NavLink>
                    <button onClick={logout} className="btn btn-danger">
                        Cerrar Sesion
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;