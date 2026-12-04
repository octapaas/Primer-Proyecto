import { Link } from 'react-router-dom';
import styles from './Item.module.css';
import { useState } from 'react';
import { useCart } from '../../../Context/CartContext';
import Alerta from '../../Alerta/Alerta';

function Item({ id, nombre, precio, stock, imagen }) {

    const [cantidad, setCantidad] = useState(0);

    const { addToCart, getCurrentQuantity } = useCart();

    const [aviso, setAviso] = useState(null);

    const [esFavorito, setEsFavorito] = useState(false);

    const mostrarAviso = (texto, tipo = "exito") => {
        setAviso({ texto, tipo });
        setTimeout(() => setAviso(null), 3000);
    };

    const incrementar = () => {
        if (cantidad + getCurrentQuantity(id) < stock) {
            setCantidad(cantidad + 1);
        }
    };

    const decrementar = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    };

    const handleAddToCart = () => {

        if (cantidad > 1) {
            addToCart({ id, nombre, precio, stock, imagen }, cantidad);
            mostrarAviso(`Agregaste ${cantidad} unidades de ${nombre} al carrito`, "exito");
            setCantidad(0);
        } else if (cantidad === 1) {
            addToCart({ id, nombre, precio, stock, imagen }, cantidad);
            mostrarAviso(`Agregaste ${cantidad} unidad de ${nombre} al carrito`, "exito");
            setCantidad(0);
        } else {
            mostrarAviso(`No hay productos en el carrito. Por favor, seleccione la cantidad que desea agregar`, "error");
        }
    };

    const marcarComoFavorito = () => {
        setEsFavorito(!esFavorito);
    };

    const enCarrito = getCurrentQuantity(id);

    return (
        <article className={styles.card}>
            <div className={styles.imageWrapper}>
                <Link to={`/tienda/${id}`} className={styles.imageLink}>
                    <img src={imagen} alt={nombre} className={styles.cardImage} />
                </Link>
                <span className={styles.favorito} onClick={marcarComoFavorito}>
                    {esFavorito ? '⭐' : '☆'}
                </span>
            </div>


            <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>
                    <Link to={`/tienda/${id}`}>{nombre}</Link>
                </h3>

                <div className={styles.precioStockRow}>
                    <span className={styles.precio}>${precio}</span>
                    <span className={styles.stock}>Stock: {stock}</span>
                </div>

                <div className={styles.accionesCompra}>
                    <div className={styles.contador}>
                        <button type="button" onClick={decrementar} disabled={cantidad === 0}>-</button>
                        <span>{cantidad}</span>
                        <button type="button" onClick={incrementar} disabled={cantidad + enCarrito >= stock}>+</button>
                    </div>

                    <button type="button" onClick={handleAddToCart} className={styles.agregar}>
                        Agregar
                    </button>
                </div>

                <Alerta aviso={aviso} />

                <div className={styles.cardFooter}>
                    <Link to={`/tienda/${id}`} className={styles.linkDetalle}>
                        Ver descripción
                    </Link>
                    <span className={styles.enCarrito}>
                        En carrito: <strong>{enCarrito}</strong>
                    </span>
                </div>
            </div>
        </article>
    );
}

export default Item;