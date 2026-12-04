import styles from "./Alerta.module.css";

function Alerta({ aviso }) {
    if (!aviso) return null;

    return (
        <div className={`${styles.alerta} ${aviso.tipo === "error" ? styles.error : styles.exito}`}>
            {aviso.texto}
        </div>
    );
}

export default Alerta;
