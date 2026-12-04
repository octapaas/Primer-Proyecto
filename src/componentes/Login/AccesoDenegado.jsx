import { Link } from "react-router-dom";
import styles from "./AccesoDenegado.module.css";

const AccesoDenegado = () => {
    return (
        <section className={styles.pageContainer}>
            <div className={styles.card}>
                <div className={styles.iconoBox}>🔒</div>
                <span className={styles.tag}>ERROR 403 // ZONA RESTRINGIDA</span>
                <h2 className={styles.titulo}>Acceso denegado</h2>
                <p className={styles.mensaje}>
                    No tenés permisos para ingresar a esta sección. Esta área es exclusiva para administradores.
                </p>

                <div className={styles.acciones}>
                    <Link to="/" className={styles.btnPrimario}>
                        Volver al Inicio
                    </Link>
                    <Link to="/tienda" className={styles.btnSecundario}>
                        Ir a la Tienda
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default AccesoDenegado;