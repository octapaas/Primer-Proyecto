import ItemList from "../ItemList/ItemList";
import { useState, useEffect } from "react";
import { readProductos } from "../../../services/productosServices";
import styles from "./ItemListContainer.module.css";

function ItemListContainer() {
    const [productos, setProductos] = useState([]);

    const [error, setError] = useState(null);
    
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        readProductos()
            .then((datos) => {
                setProductos(datos);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return (
            <div className={styles.estadoContainer}>
                <div className={styles.spinner}></div>
                <p className={styles.textoCargando}>Cargando productos, por favor espere...</p>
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
        <div className={styles.tiendaWrapper}>
            <ItemList productos={productos} mensaje={"Más vendidos"} />
        </div>
    );
}

export default ItemListContainer;