import { useState, useEffect } from "react";
import EquipoList from "../EquipoList/EquipoList";
import { readSocios } from "../../../services/sociosServices";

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
        return <p>Cargando socios, por favor espere...</p>;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <>
        <EquipoList equipo={socios} mensaje={"Nuestros Socios"}/>
        </>     
    )
}

export default EquipoContainer;