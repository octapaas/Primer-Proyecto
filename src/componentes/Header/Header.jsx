import { Link } from 'react-router-dom';
import styles from './Header.module.css';
import { useCart } from '../../Context/CartContext';
import { useAuth } from '../../Context/AuthContext';

function Header() {

    const { getCartQuantity } = useCart();

    const totalItems = getCartQuantity();

    const { user, logout } = useAuth();

    return (
        <header className={styles.header}>
            <div>
                <div>
                    <h1>
                        Tienda de Productos
                    </h1>
                    <p>
                        Juegos digitales y saldo virtual
                    </p>
                </div>
                <nav>
                    <Link to="/">
                        Inicio
                    </Link>
                    <Link to="/tienda">
                        Tienda
                    </Link>
                    <Link to="/contacto">
                        Contacto
                    </Link>
                    <Link to="/carrito">
                        Carrito 🛒 {totalItems > 0 && <span>{totalItems}</span>}
                    </Link>
                    {user ? (
                        <>
                            <Link to="/perfil">
                                Mi Perfil ({user.email})
                            </Link>

                            <span>¡Hola, {user.email}!</span>

                            {user.rol === "admin" && (
                                <>
                                    <Link to="/gestion">
                                        Gestionar productos
                                    </Link>
                                    <Link to="/admin/cupones">
                                        Gestionar cupones
                                    </Link>
                                </>
                            )}

                            <button onClick={logout}>
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <Link to="/login">
                            Iniciar sesión
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}
export default Header;