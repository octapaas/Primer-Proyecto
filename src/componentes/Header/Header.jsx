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
            <div className={styles.contenedor}>
                <Link to="/" className={styles.marca}>
                    <div className={styles.logoBadge}>🎮</div>
                    <div className={styles.marcaTextos}>
                        <h1>
                            Digital <span className={styles.acentoMarca}>Fun</span>
                        </h1>
                        <p>Tienda de juegos digitales</p>
                    </div>
                </Link>

                <nav className={styles.nav}>
                    <Link to="/" className={styles.link}>
                        Inicio
                    </Link>
                    <Link to="/tienda" className={styles.link}>
                        Tienda
                    </Link>
                    <Link to="/contacto" className={styles.link}>
                        Contacto
                    </Link>
                    <Link to="/carrito" className={styles.linkCarrito}>
                        Carrito 🛒 {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
                    </Link>

                    {user ? (
                        <>
                            <Link to="/perfil" className={styles.link}>
                                Mi Perfil ({user.email})
                            </Link>

                            {user.rol === "admin" && (
                                <>
                                    <Link to="/gestion" className={styles.linkAdmin}>
                                        Gestionar productos
                                    </Link>
                                    <Link to="/admin/cupones" className={styles.linkAdmin}>
                                        Gestionar cupones
                                    </Link>
                                </>
                            )}

                            <button onClick={logout} className={styles.botonSalir}>
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className={styles.botonLogin}>
                            Iniciar sesión
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Header;