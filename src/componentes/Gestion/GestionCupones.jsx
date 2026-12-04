import { useEffect, useState } from "react";
import { readCupones, crearCupon, eliminarCupon } from "../../services/cuponesServices";
import Alerta from "../Alerta/Alerta";
import styles from "./GestionCupones.module.css";

function GestionCupones() {
    const [cupones, setCupones] = useState([]);

    const [codigoCupon, setCodigoCupon] = useState("");

    const [porcentajeCupon, setPorcentajeCupon] = useState("");

    const [cargando, setCargando] = useState(true);

    const [aviso, setAviso] = useState(null);

    const [confirmarId, setConfirmarId] = useState(null);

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
        try {
            await eliminarCupon(id);
            setCupones((prev) => prev.filter((cupon) => cupon.id !== id));
            setConfirmarId(null);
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
        <section className={styles.container}>
            <h1 className={styles.tituloPrincipal}>Gestión de Cupones</h1>
            <Alerta aviso={aviso} />
            <div className={styles.panelLayout}>
                <div className={styles.columnaForm}>
                    <form onSubmit={manejarCrearCupon} className={styles.formulario}>
                        <h3 className={styles.tituloForm}>Crear nuevo cupón</h3>
                        <div className={styles.campo}>
                            <label htmlFor="codigoCupon" className={styles.label}>Código del cupón:</label>
                            <input
                                id="codigoCupon"
                                type="text"
                                placeholder="Ej: VERANO26"
                                value={codigoCupon}
                                onChange={(e) => setCodigoCupon(e.target.value)}
                                className={`${styles.input} ${styles.inputCodigo}`}
                                required
                            />
                        </div>

                        <div className={styles.campo}>
                            <label htmlFor="porcentajeCupon" className={styles.label}>Porcentaje de descuento (%):</label>
                            <input
                                id="porcentajeCupon"
                                type="number"
                                min="1"
                                max="100"
                                placeholder="Ej: 20"
                                value={porcentajeCupon}
                                onChange={(e) => setPorcentajeCupon(e.target.value)}
                                className={styles.input}
                                required
                            />
                        </div>

                        <button type="submit" className={styles.btnGuardar}>Guardar cupón</button>
                    </form>
                </div>

                <div className={styles.columnaLista}>
                    <h2 className={styles.subtituloLista}>Cupones activos ({cupones.length})</h2>
                    {cupones.length === 0 ? (
                        <p className={styles.vacio}>No hay cupones cargados.</p>
                    ) : (
                        <ul className={styles.lista}>
                            {cupones.map((cupon) => (
                                <li key={cupon.id} className={styles.item}>
                                    <div className={styles.cuponInfo}>
                                        <span className={styles.codigoBadge}>{cupon.codigo}</span>
                                        <span className={styles.descuentoBadge}>{cupon.porcentaje}% OFF</span>
                                    </div>
                                    {confirmarId === cupon.id ? (
                                        <div className={styles.confirmacionBox}>
                                            <span className={styles.confirmacionTexto}>¿Eliminar?</span>
                                            <button type="button" onClick={() => manejarEliminarCupon(cupon.id)} className={styles.btnConfirmarSi}>
                                                Sí
                                            </button>
                                            <button type="button" onClick={() => setConfirmarId(null)} className={styles.btnConfirmarNo}>
                                                No
                                            </button>
                                        </div>
                                    ) : (
                                        <button type="button" onClick={() => setConfirmarId(cupon.id)} className={styles.btnEliminar}                                       >
                                            Eliminar
                                        </button>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}

export default GestionCupones;