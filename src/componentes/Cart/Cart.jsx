import { useCart } from "../../Context/CartContext";
import { useAuth } from "../../Context/AuthContext";
import { useState } from "react";
import { Link } from "react-router-dom";
import { validarCupon } from "../../services/cuponesServices";
import { crearOrden } from "../../services/ordenesServices";
import Alerta from "../Alerta/Alerta";
import styles from './Cart.module.css';

const Cart = () => {
    const { cart, clearCart, getCartTotal, removeItem, addToCart, decreaseQuantity } = useCart();

    const { user } = useAuth();

    const [codigoInput, setCodigoInput] = useState("");

    const [cuponAplicado, setCuponAplicado] = useState(null);

    const [procesando, setProcesando] = useState(false);

    const [ordenCompletada, setOrdenCompletada] = useState(null);

    const [aviso, setAviso] = useState(null);

    const mostrarAviso = (texto, tipo = "exito") => {
        setAviso({ texto, tipo });
        setTimeout(() => {
            setAviso(null);
        }, 5000);
    };

    if (ordenCompletada) {
        return (
            <section className={styles.pageContainer}>
                <div className={styles.comprobante}>
                    <div className={styles.comprobanteHeader}>
                        <span className={styles.checkBadge}>✓ Compra Exitosa</span>
                        <h2>¡Gracias por tu compra!</h2>
                        <p>Tu pedido fue procesado correctamente.</p>
                        <div className={styles.ordenCodigoBox}>
                            <span>Código de orden:</span>
                            <strong>{ordenCompletada.id}</strong>
                        </div>
                    </div>
                    <div className={styles.comprobanteBody}>
                        <h3>Resumen de tu compra:</h3>
                        <ul className={styles.listaComprobante}>
                            {ordenCompletada.items.map((item) => (
                                <li key={item.id}>
                                    <span>{item.nombre} <strong>x{item.cantidad}</strong></span>
                                    <span>${item.precio * item.cantidad}</span>
                                </li>
                            ))}
                        </ul>

                        {ordenCompletada.cupon && (
                            <p className={styles.descuentoLinea}>
                                Cupón aplicado ({ordenCompletada.cupon}): <span>-${ordenCompletada.descuento}</span>
                            </p>
                        )}

                        <div className={styles.totalComprobante}>
                            <span>Total abonado:</span>
                            <strong>${ordenCompletada.total}</strong>
                        </div>
                    </div>
                    <Link to="/tienda">
                        <button type="button" className={styles.btnPrincipal}>Volver a la tienda</button>
                    </Link>
                </div>
            </section>
        );
    }

    if (cart.length === 0) {
        return (
            <section className={styles.pageContainer}>
                <div className={styles.carritoVacio}>
                    <h1>El carrito está vacío</h1>
                    <p>Todavía no agregaste ningún juego. Explorá el catálogo para empezar.</p>
                    <Link to="/tienda" className={styles.btnPrincipal}>
                        Ir a la tienda
                    </Link>
                </div>
            </section>
        );
    }

    const manejarAplicarCupon = async (e) => {
        e.preventDefault();

        if (!codigoInput.trim()) {
            mostrarAviso("Ingresá un código de cupón.", "error");
            return;
        }

        try {
            const cuponValido = await validarCupon(codigoInput);

            if (!cuponValido) {
                mostrarAviso("El cupón ingresado no existe o no está activo.", "error");
                setCuponAplicado(null);
                return;
            }

            setCuponAplicado(cuponValido);
            mostrarAviso(`¡Cupón "${cuponValido.codigo}" aplicado! Tenés un ${cuponValido.porcentaje}% de descuento.`, "exito");
        } catch (error) {
            console.error(error);
            mostrarAviso("Error al validar el cupón.", "error");
        }
    };

    const subtotal = getCartTotal();

    const montoDescuento = cuponAplicado ? (subtotal * cuponAplicado.porcentaje) / 100 : 0;

    const totalFinal = subtotal - montoDescuento;

    const handleVaciarCarrito = () => {
        clearCart();
        setCuponAplicado(null);
        setCodigoInput("");
    };

    const handleFinalizarCompra = async () => {
        setProcesando(true);

        try {
            const nuevaOrden = {
                comprador: user ? user.email : "Invitado",
                items: cart.map((item) => ({
                    id: item.id,
                    nombre: item.nombre,
                    precio: item.precio,
                    cantidad: item.quantity
                })),
                cupon: cuponAplicado ? cuponAplicado.codigo : null,
                descuento: montoDescuento,
                total: totalFinal
            };

            const ordenId = await crearOrden(nuevaOrden);

            const resumenProductos = nuevaOrden.items
                .map((item) => `- ${item.nombre} x ${item.cantidad}`)
                .join("\n");

            setOrdenCompletada({
                id: ordenId,
                ...nuevaOrden
            });
            handleVaciarCarrito();
        } catch (error) {
            console.error("Error al finalizar la compra:", error);
            mostrarAviso("Hubo un problema al procesar tu compra. Intentá nuevamente.", "error");
        } finally {
            setProcesando(false);
        }
    };

    return (
        <section className={styles.pageContainer}>
            <h1 className={styles.tituloPagina}>Carrito de Compras</h1>

            <div className={styles.cartLayout}>
                <div className={styles.itemsLista}>
                    {cart.map(item => (
                        <article key={item.id} className={styles.cartItem}>
                            <img src={item.imagen} alt={item.nombre} className={styles.itemImage} />

                            <div className={styles.itemInfo}>
                                <h4 className={styles.itemNombre}>{item.nombre}</h4>
                                <p className={styles.itemUnitario}>Precio unitario: ${item.precio}</p>
                            </div>

                            <div className={styles.itemControles}>
                                <div className={styles.contador}>
                                    <button type="button" onClick={() => decreaseQuantity(item.id)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button type="button" onClick={() => addToCart(item, 1)} disabled={item.quantity >= item.stock}>+</button>
                                </div>

                                <p className={styles.itemSubtotal}>${item.precio * item.quantity}</p>

                                <button
                                    type="button"
                                    onClick={() => removeItem(item.id)}
                                    className={styles.btnEliminar}
                                >
                                    Eliminar
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                <aside className={styles.resumenBox}>
                    <h2 className={styles.resumenTitulo}>Resumen del pedido</h2>

                    <form onSubmit={manejarAplicarCupon} className={styles.cuponForm}>
                        <input
                            type="text"
                            placeholder="Código de cupón"
                            value={codigoInput}
                            onChange={(e) => setCodigoInput(e.target.value)}
                            className={styles.cuponInput}
                        />
                        <button type="submit" className={styles.btnCupon}>
                            Aplicar
                        </button>
                    </form>

                    {cuponAplicado && (
                        <div className={styles.cuponActivo}>
                            <p>Cupón: <strong>{cuponAplicado.codigo}</strong> ({cuponAplicado.porcentaje}% OFF)</p>
                            <button
                                type="button"
                                onClick={() => { setCuponAplicado(null); setCodigoInput(""); }}
                                className={styles.btnQuitarCupon}>Quitar</button>
                        </div>
                    )}

                    <Alerta aviso={aviso} />

                    <div className={styles.totalesBox}>
                        <div className={styles.filaTotal}>
                            <span>Subtotal</span>
                            <span>${subtotal}</span>
                        </div>

                        {cuponAplicado && (
                            <div className={`${styles.filaTotal} ${styles.filaDescuento}`}>
                                <span>Descuento ({cuponAplicado.porcentaje}%)</span>
                                <span>-${montoDescuento}</span>
                            </div>
                        )}

                        <div className={styles.filaTotalFinal}>
                            <span>Total a pagar</span>
                            <span className={styles.montoFinal}>${totalFinal}</span>
                        </div>
                    </div>

                    <div className={styles.accionesCheckout}>
                        <button
                            type="button"
                            onClick={handleFinalizarCompra}
                            disabled={procesando}
                            className={styles.btnPrincipal}>
                            {procesando ? "Procesando compra..." : "Finalizar Compra"}
                        </button>

                        <button
                            type="button"
                            onClick={handleVaciarCarrito}
                            className={styles.btnSecundario}>
                            Vaciar Carrito
                        </button>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default Cart;

