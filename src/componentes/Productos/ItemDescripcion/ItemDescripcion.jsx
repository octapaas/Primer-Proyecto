import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from '../../../Context/CartContext';
import styles from './ItemDescripcion.module.css';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../firestore/config";
import Alerta from "../../Alerta/Alerta";

function ItemDescripcion() {

    const { id } = useParams();

    const { addToCart, getCurrentQuantity } = useCart();

    const [productos, setProductos] = useState([]);

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    const [aviso, setAviso] = useState(null);

    const [esFavorito, setEsFavorito] = useState(false);
    
    const [cantidad, setCantidad] = useState(0);

    const mostrarAviso = (texto, tipo = "exito") => {
        setAviso({ texto, tipo });
        setTimeout(() => setAviso(null), 3500);
    };

    useEffect(() => {
        const productosDB = collection(db, "productos");

        getDocs(productosDB)
            .then((resp) => {
                setProductos(resp.docs.map((doc) => {
                    return { id: doc.id, ...doc.data() };
                }));
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    const productoID = productos.find((producto) => producto.id === id);

    const incrementar = () => {
        if (cantidad + getCurrentQuantity(productoID.id) < productoID.stock) {
            setCantidad(cantidad + 1);
        }
    };

    const decrementar = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    };

    const agregarAlCarrito = () => {
        if (cantidad > 1) {
            addToCart(productoID, cantidad);
            mostrarAviso(`Agregaste ${cantidad} unidades de ${productoID.nombre} al carrito`, "exito");
            setCantidad(0);
        } else if (cantidad === 1) {
            addToCart(productoID, cantidad);
            mostrarAviso(`Agregaste ${cantidad} unidad de ${productoID.nombre} al carrito`, "exito");
            setCantidad(0);
        } else {
            mostrarAviso("No hay productos en el carrito. Por favor, seleccione la cantidad que desea agregar", "error");
        }
    };

    const marcarComoFavorito = () => {
        setEsFavorito(!esFavorito);
    };

    if (cargando) {
        return (
            <div className={styles.estadoContainer}>
                <div className={styles.spinner}></div>
                <p className={styles.textoCargando}>Cargando producto...</p>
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

    if (!productoID) {
        return (
            <div className={styles.estadoContainer}>
                <p className={styles.textoError}>Producto no encontrado.</p>
                <Link to="/tienda" className={styles.volverBtn}>Volver a la Tienda</Link>
            </div>
        );
    }

    return (
        <section className={styles.pageContainer}>
            <div className={styles.topBar}>
                <Link to="/tienda" className={styles.volverLink}>
                    ← Volver a la Tienda
                </Link>
            </div>

            <div className={styles.detalleLayout}>

                <div className={styles.columnaIzquierda}>
                    <div className={styles.imageWrapper}>
                        <img src={productoID.imagen} alt={productoID.nombre} className={styles.cardImage} />
                        <span className={styles.favorito} onClick={marcarComoFavorito}>
                            {esFavorito ? '⭐' : '☆'}
                        </span>
                    </div>

                    <div className={styles.descripcionBox}>
                        <h2 className={styles.subtitulo}>Acerca de este juego</h2>
                        <p className={styles.detallesTexto}>{productoID.detalles}</p>
                    </div>
                </div>

                <aside className={styles.panelCompra}>
                    <h1 className={styles.tituloJuego}>{productoID.nombre}</h1>

                    <div className={styles.precioBloque}>
                        <span className={styles.precioLabel}>Precio final</span>
                        <span className={styles.precio}>${productoID.precio}</span>
                    </div>

                    <div className={styles.infoExtra}>
                        <p className={styles.stock}>
                            Stock disponible: <strong>{productoID.stock}</strong>
                        </p>
                        <p className={styles.enCarrito}>
                            En el carrito: <strong>{getCurrentQuantity(productoID.id)}</strong>
                        </p>
                    </div>

                    <div className={styles.contadorRow}>
                        <span className={styles.cantidadLabel}>Cantidad:</span>
                        <div className={styles.contador}>
                            <button onClick={decrementar} disabled={cantidad === 0}>-</button>
                            <p>{cantidad}</p>
                            <button onClick={incrementar}disabled={cantidad + getCurrentQuantity(productoID.id) >= productoID.stock}>+</button>
                        </div>

                    </div>

                    <button onClick={agregarAlCarrito} className={styles.agregar}>
                        Agregar al Carrito
                    </button>

                    <Alerta aviso={aviso} />

                    <Link to="/tienda" className={styles.volverBtn}>
                        Volver a la Tienda
                    </Link>
                </aside>

            </div>
        </section>
    );
}

export default ItemDescripcion;
