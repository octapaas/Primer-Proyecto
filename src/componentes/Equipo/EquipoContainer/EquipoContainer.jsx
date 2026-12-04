import { useState, useEffect } from "react";
import EquipoList from "../EquipoList/EquipoList";
import { readSocios } from "../../../services/sociosServices";
import styles from './EquipoContainer.module.css';

function EquipoContainer() {
    const [socios, setSocios] = useState([]);

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        readSocios()
            .then((datos) => {
                setSocios(datos);
            })
            .catch((err) => {
                setError(err.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return (
            <div className={styles.estadoContainer}>
                <div className={styles.spinner}></div>
                <p className={styles.textoCargando}>Cargando socios, por favor espere...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className={styles.estadoContainer}>
                <p className={styles.textoError}>Error: {error}</p>
            </div>
        );
    }

    return (
        <div className={styles.wrapper}>
            <EquipoList equipo={socios} mensaje={"Nuestros Socios"} />
        </div>
    );

}

export default EquipoContainer;