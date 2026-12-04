import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { readProductos } from "../../services/productosServices";
import styles from "./Inicio.module.css";

function Inicio() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [slideActual, setSlideActual] = useState(0);

    useEffect(() => {
        readProductos()
            .then((datos) => {
                setProductos(datos.slice(0, 10));
            })
            .catch((err) => console.error(err))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) {
        return <p className={styles.mensaje}>Cargando ofertas destacadas...</p>;
    }

    const slides = [];
    for (let i = 0; i < productos.length; i += 5) {
        slides.push(productos.slice(i, i + 5));
    }

    const grupoActual = slides[slideActual] || [];
    const principal = grupoActual[0];           
    const secundarios = grupoActual.slice(1, 5); 

    const anteriorSlide = () => {
        setSlideActual((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    const siguienteSlide = () => {
        setSlideActual((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    return (
        <section className={styles.contenedor}>
            <div className={styles.encabezado}>
                <h2>Mas Vendidos</h2>
                <Link to="/tienda" className={styles.verTodo}>
                    Ver todo el catálogo →
                </Link>
            </div>

            {grupoActual.length > 0 && (
                <div className={styles.carruselWrapper}>
                    {slides.length > 1 && (
                        <button onClick={anteriorSlide} className={styles.flecha} aria-label="Anterior">
                            ◀
                        </button>
                    )}

                    <div className={styles.bentoGrid}>
                        {principal && (
                            <Link to={`/tienda/${principal.id}`} className={styles.cardGrande}>
                                <img src={principal.imagen} alt={principal.nombre} />
                                <div className={styles.infoGrande}>
                                    <span className={styles.badge}>DESTACADO</span>
                                    <h3>{principal.nombre}</h3>
                                    <p className={styles.precio}>${principal.precio}</p>
                                </div>
                            </Link>
                        )}

                        <div className={styles.columnaDerecha}>
                            {secundarios.map((prod) => (
                                <Link key={prod.id} to={`/tienda/${prod.id}`} className={styles.cardChica}>
                                    <img src={prod.imagen} alt={prod.nombre} />
                                    <div className={styles.infoChica}>
                                        <h4>{prod.nombre}</h4>
                                        <span className={styles.precioChico}>${prod.precio}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {slides.length > 1 && (
                        <button onClick={siguienteSlide} className={styles.flecha} aria-label="Siguiente">
                            ▶
                        </button>
                    )}
                </div>
            )}

            {slides.length > 1 && (
                <div className={styles.indicadores}>
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setSlideActual(index)}
                            className={`${styles.punto} ${slideActual === index ? styles.puntoActivo : ""}`}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default Inicio;
