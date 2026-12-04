import TarjetaEquipo from "../TarjetaEquipo/TarjetaEquipo";
import styles from './EquipoList.module.css';

function EquipoList({ equipo, mensaje }) {
    return (
        <section className={styles.seccion}>
            {mensaje && <h1 className={styles.titulo}>{mensaje}</h1>}
            
            <div className={styles.equipo}>
                {equipo.map((integrante) => (
                    <TarjetaEquipo 
                        key={integrante.id} 
                        {...integrante} 
                    />
                ))}
            </div>
        </section>
    );
}

export default EquipoList;