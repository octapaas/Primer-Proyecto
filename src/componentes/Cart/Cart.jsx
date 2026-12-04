import { useCart } from "../../Context/CartContext";
import { useAuth } from "../../Context/AuthContext";
import { useState } from "react";
import { Link } from "react-router-dom";
import { validarCupon } from "../../services/cuponesServices";
import { crearOrden } from "../../services/ordenesServices";
import Alerta from "../Alerta/Alerta";
import styles from '../Productos/Item/Item.module.css';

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
            <div className={styles.comprobante}>
                <h2>¡Gracias por tu compra!</h2>
                <p>Tu pedido fue procesado correctamente. Código de orden: <strong>{ordenCompletada.id}</strong></p>

                <h3>Resumen de tu compra:</h3>
                <ul>
                    {ordenCompletada.items.map((item) => (
                        <li key={item.id}>
                            {item.nombre} x {item.cantidad} — ${item.precio * item.cantidad}
                        </li>
                    ))}
                </ul>

                {ordenCompletada.cupon && (
                    <p>Cupón aplicado ({ordenCompletada.cupon}): -${ordenCompletada.descuento}</p>
                )}

                <h3>Total abonado: ${ordenCompletada.total}</h3>

                <Link to="/tienda">
                    <button type="button">Volver a la tienda</button>
                </Link>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div>
                <Link to="/tienda">Ir a la tienda</Link>
                <h1>El carrito está vacío.</h1>
                <p>Agrega productos para comenzar.</p>
            </div>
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
        <div>
            <h1>Carrito de Compras</h1>
            {cart.map(item => (
                <div key={item.id} className="cart-item">
                    <img src={item.imagen} alt={item.nombre} className={styles.cardImage} />
                    <h4>{item.nombre}</h4>
                    <div>
                        <button onClick={() => decreaseQuantity(item.id)}>-</button>
                        <span> Cantidad: {item.quantity} </span>
                        <button
                            onClick={() => addToCart(item, 1)}
                            disabled={item.quantity >= item.stock}>
                            +
                        </button>
                    </div>
                    <p>Precio unitario: ${item.precio}</p>
                    <p>Subtotal: ${item.precio * item.quantity}</p>
                    <button onClick={() => removeItem(item.id)}>Eliminar los Artículos</button>
                </div>
            ))}
            <hr />
            <form onSubmit={manejarAplicarCupon}>
                <input
                    type="text"
                    placeholder="Código de cupón"
                    value={codigoInput}
                    onChange={(e) => setCodigoInput(e.target.value)}
                />
                <button type="submit">Aplicar cupón</button>
            </form>

            {cuponAplicado && (
                <div>
                    <p>Cupón aplicado: <strong>{cuponAplicado.codigo}</strong> ({cuponAplicado.porcentaje}% OFF)</p>
                    <button type="button" onClick={() => { setCuponAplicado(null); setCodigoInput(""); }}>
                        Quitar cupón
                    </button>
                </div>
            )}

            <Alerta aviso={aviso} />

            <p>Subtotal: ${subtotal}</p>
            {cuponAplicado && (
                <p>Descuento ({cuponAplicado.porcentaje}%): -${montoDescuento}</p>
            )}

            <h3>Total a pagar: ${totalFinal}</h3>

            <button type="button" onClick={handleFinalizarCompra} disabled={procesando}>
                {procesando ? "Procesando compra..." : "Finalizar Compra"}
            </button>
            <button onClick={handleVaciarCarrito}>Vaciar Carrito</button>
        </div>
    );
};

export default Cart;
