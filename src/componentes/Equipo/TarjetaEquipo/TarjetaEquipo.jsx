import styles from './TarjetaEquipo.module.css';

function TarjetaEquipo({ id, nombre, detalles, rol, logo, email }) {
    return (
        <article className={styles.card}>
            <div className={styles.headerCard}>
                <img src={logo} alt={nombre} className={styles.logo} />
                <div className={styles.titulos}>
                    <h3 className={styles.nombre}>{nombre}</h3>
                    <span className={styles.rol}>{rol}</span>
                </div>
            </div>

            <p className={styles.detalles}>{detalles}</p>

            <div className={styles.footerCard}>
                <span className={styles.emailLabel}>E-mail de Contacto:</span>
                <a href={`mailto:${email}`} className={styles.email}>{email}</a>
            </div>
        </article>
    );
}

export default TarjetaEquipo;