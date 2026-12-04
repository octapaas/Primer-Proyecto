import { useAuth } from "../../Context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Perfil.module.css";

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

    if (!user) {
        return null;
    }

    const inicial = user.email ? user.email.charAt(0).toUpperCase() : "U";

    return (
        <section className={styles.pageContainer}>
            <div className={styles.perfilCard}>
                <div className={styles.headerPerfil}>
                    <div className={styles.avatar}>
                        {inicial}
                    </div>
                    <h2 className={styles.titulo}>Mi Perfil</h2>
                    <span className={styles.rolBadge}>{user.rol}</span>
                </div>

                <div className={styles.datosBox}>
                    <p className={styles.saludo}>
                        ¡Hola de nuevo, <strong>{user.email}</strong>!
                    </p>
                    <div className={styles.datoFila}>
                        <span>Rol de cuenta:</span>
                        <strong>{user.rol}</strong>
                    </div>
                </div>

                <div className={styles.acciones}>
                    <Link to="/tienda" className={styles.btnTienda}>
                        Ir a la Tienda
                    </Link>

                    <button type="button" onClick={handleLogout} className={styles.btnLogout}>
                        Cerrar sesión
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Perfil;
