import { useCart } from "../../Context/CartContext";
import { useState } from "react";
import { validarCupon } from "../../services/cuponesServices";
import styles from '../Productos/Item/Item.module.css';

const Cart = () => {

    const { cart, clearCart, getCartTotal, removeItem, addToCart, decreaseQuantity } = useCart();

    const [codigoInput, setCodigoInput] = useState("");

    const [cuponAplicado, setCuponAplicado] = useState(null);

    if (cart.length === 0) {
        return (
            <div>
                <h1>El carrito está vacío.</h1>
                <p>Agrega productos para comenzar.</p>
            </div>
        );
    }

    const manejarAplicarCupon = async (e) => {
        e.preventDefault();

        if (!codigoInput.trim()) {
            alert("Ingresá un código de cupón.");
            return;
        }

        try {
            const cuponValido = await validarCupon(codigoInput);

            if (!cuponValido) {
                alert("El cupón ingresado no existe o no está activo.");
                setCuponAplicado(null);
                return;
            }

            setCuponAplicado(cuponValido);
            alert(`¡Cupón "${cuponValido.codigo}" aplicado! Tenés un ${cuponValido.porcentaje}% de descuento.`);
        } catch (error) {
            console.error(error);
            alert("Error al validar el cupón.");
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

    return (
        <div>
            <h1>Carrito de Compras</h1>
            {cart.map(item => (
                <div key={item.id} className="cart-item">
                    <img src={item.imagen} alt={item.nombre} className={styles.cardImage}></img>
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
            <p>Subtotal: ${subtotal}</p>
            {cuponAplicado && (
                <p>Descuento ({cuponAplicado.porcentaje}%): -${montoDescuento}</p>
            )}

            <h3>Total a pagar: ${totalFinal}</h3>

            <button onClick={handleVaciarCarrito}>Vaciar Carrito</button>
        </div>
    );
};

export default Cart;
