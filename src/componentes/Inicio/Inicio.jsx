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
        return (
            <div className={styles.estadoContainer}>
                <div className={styles.spinner}></div>
                <p className={styles.mensaje}>Cargando ofertas destacadas...</p>
            </div>
        );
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
        <div className={styles.pageWrapper}>
            <section className={styles.heroBanner}>
                <div className={styles.heroContenido}>
                    <span className={styles.heroTag}>⚡ TIENDA DIGITAL GAMER</span>
                    <h1 className={styles.heroTitulo}>
                        Tus juegos favoritos virtuales al instante en{" "}
                        <span className={styles.heroAcento}>Digital Fun</span>
                    </h1>
                    <p className={styles.heroSubtitulo}>
                        Explorá nuestro catálogo de claves digitales de juegos para todas las plataformas. Rápido, seguro y con entrega inmediata.
                    </p>
                    <div className={styles.heroBotones}>
                        <Link to="/tienda" className={styles.btnHeroPrimario}>
                            Explorar Tienda →
                        </Link>
                        <Link to="/contacto" className={styles.btnHeroSecundario}>
                            Nuestros Socios
                        </Link>
                    </div>
                </div>

                <div className={styles.heroVisual}>
                    <div className={styles.heroCardFlotante}>
                        <div className={styles.heroCardTop}>
                            <span className={styles.statusDot}></span>
                            <span>SISTEMA ACTIVO // 24/7</span>
                        </div>
                        <p className={styles.heroCardTitulo}>CATÁLOGO MULTIPLATAFORMA</p>
                        <div className={styles.plataformasBadges}>
                            <span>STEAM</span>
                            <span>PSN</span>
                            <span>XBOX</span>
                            <span>NINTENDO</span>
                        </div>
                        <div className={styles.heroCardFooter}>
                            <span>Cupón de bienvenida</span>
                            <strong>DESCUENTOS ACTIVOS</strong>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.contenedor}>
                <div className={styles.encabezado}>
                    <h2>Más Vendidos</h2>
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
                                aria-label={`Ir a página ${index + 1}`}
                                className={`${styles.punto} ${slideActual === index ? styles.puntoActivo : ""}`}
                            />
                        ))}
                    </div>
                )}
            </section>

            <section className={styles.beneficiosSection}>
                <div className={styles.beneficioCard}>
                    <span className={styles.beneficioIcono}>⚡</span>
                    <div>
                        <h3>Entrega Inmediata</h3>
                        <p>Recibí tus códigos digitales y recargas al instante tras confirmar tu pedido.</p>
                    </div>
                </div>

                <div className={styles.beneficioCard}>
                    <span className={styles.beneficioIcono}>🛡️</span>
                    <div>
                        <h3>Compra Segura</h3>
                        <p>Trabajamos con socios verificados y cupones de descuento oficiales.</p>
                    </div>
                </div>

                <div className={styles.beneficioCard}>
                    <span className={styles.beneficioIcono}>🎮</span>
                    <div>
                        <h3>Multiplataforma</h3>
                        <p>Catálogo disponible para PC, PlayStation, Xbox y Nintendo.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Inicio;
