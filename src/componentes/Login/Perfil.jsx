import { useAuth } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";

const Perfil = () => {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            navigate("/");
            await logout();

        } catch (error) {
            console.error("Error al cerrar sesión:", error);
        }
    };

    return (
        <div>
            <h2>Mi Perfil</h2>

            <p>
                ¡Hola de nuevo, {user.email}!
            </p>

            <p>
                Tu rol: {user.rol}
            </p>

            <button onClick={handleLogout}>
                Cerrar sesión
            </button>
        </div>
    );
};

export default Perfil;