import { useEffect, useState } from "react";
import { readCupones, crearCupon, eliminarCupon } from "../../services/cuponesServices";
import Alerta from "../Alerta/Alerta";

function GestionCupones() {
    const [cupones, setCupones] = useState([]);

    const [codigoCupon, setCodigoCupon] = useState("");

    const [porcentajeCupon, setPorcentajeCupon] = useState("");

    const [cargando, setCargando] = useState(true);

    const [aviso, setAviso] = useState(null);

    const mostrarAviso = (texto, tipo = "exito") => {
        setAviso({ texto, tipo });
        setTimeout(() => setAviso(null), 3500);
    };


    useEffect(() => {
        const cargarCupones = async () => {
            try {
                const datos = await readCupones();
                setCupones(datos);
            } catch (error) {
                console.error("Error cargando cupones:", error);
            } finally {
                setCargando(false);
            }
        };

        cargarCupones();
    }, []);

    const manejarCrearCupon = async (e) => {
        e.preventDefault();
        const porcentajeNum = Number(porcentajeCupon);

        if (!codigoCupon.trim() || porcentajeNum <= 0 || porcentajeNum > 100) {
            mostrarAviso("Ingresá un código válido y un porcentaje entre 1 y 100.", "error");
            return;
        }

        try {
            const creado = await crearCupon(codigoCupon, porcentajeNum);

            if (!creado) {
                mostrarAviso(`El cupón "${codigoCupon.toUpperCase()}" ya existe.`, "error");
                return;
            }

            setCupones((prev) => [...prev, creado]);
            mostrarAviso(`¡Cupón "${creado.codigo}" (${creado.porcentaje}% OFF) creado con éxito!`, "exito");
            setCodigoCupon("");
            setPorcentajeCupon("");
        } catch (error) {
            console.error(error);
            mostrarAviso("Hubo un error al crear el cupón.", "error");
        }
    };

    const manejarEliminarCupon = async (id) => {
        const confirmar = window.confirm("¿Desea eliminar este cupón?");
        if (!confirmar) return;

        try {
            await eliminarCupon(id);
            setCupones((prev) => prev.filter((cupon) => cupon.id !== id));
            mostrarAviso("Cupón eliminado correctamente.", "exito");
        } catch (error) {
            console.error(error);
            mostrarAviso("No se pudo eliminar el cupón.", "error");
        }
    };

    if (cargando) {
        return <p>Cargando cupones...</p>;
    }

    return (
        <div>
            <h2>Gestión de Cupones</h2>
            <Alerta aviso={aviso} />

            <form onSubmit={manejarCrearCupon}>
                <div>
                    <label htmlFor="codigoCupon">Código del cupón:</label>
                    <input
                        id="codigoCupon"
                        type="text"
                        placeholder="Ej: VERANO20"
                        value={codigoCupon}
                        onChange={(e) => setCodigoCupon(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="porcentajeCupon">Porcentaje de descuento (%):</label>
                    <input
                        id="porcentajeCupon"
                        type="number"
                        min="1"
                        max="100"
                        placeholder="Ej: 20"
                        value={porcentajeCupon}
                        onChange={(e) => setPorcentajeCupon(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">Guardar cupón</button>
            </form>

            <hr />

            <h3>Cupones activos</h3>
            {cupones.length === 0 ? (
                <p>No hay cupones cargados.</p>
            ) : (
                <ul>
                    {cupones.map((cupon) => (
                        <li key={cupon.id}>
                            <strong>{cupon.codigo}</strong> — {cupon.porcentaje}% OFF{" "}
                            <button type="button" onClick={() => manejarEliminarCupon(cupon.id)}>
                                Eliminar
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default GestionCupones;