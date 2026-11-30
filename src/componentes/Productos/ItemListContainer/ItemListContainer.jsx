import ItemList from "../ItemList/ItemList";
import { useState, useEffect } from "react";
import { readProductos } from "../../../services/productosServices";

function ItemListContainer() {
    const [productos, setProductos] = useState([]);

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        readProductos()
        .then ((datos) => {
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
        return <p>Cargando productos, por favor espere...</p>;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <>
            <ItemList productos={productos} mensaje={"Más vendidos"} />
        </>
    )
}

export default ItemListContainer;