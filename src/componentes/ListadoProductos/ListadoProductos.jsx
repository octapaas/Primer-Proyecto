import styles from "./ListadoProductos.module.css";

function ListadoProductos({ productos, onEditar, onEliminar }) {

    if (productos.length === 0) {
        return <p className={styles.vacio}>No hay productos cargados.</p>;
    }

    return (
        <ul className={styles.lista}>
            {productos.map((producto) => (
                <li key={producto.id} className={styles.item}>
                    <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className={styles.miniatura} />
                    <div className={styles.infoPrincipal}>
                        <span className={styles.nombre}>{producto.nombre}</span>
                        <span className={styles.detalles}>{producto.detalles}</span>
                    </div>
                    <div className={styles.metaInfo}>
                        <span className={styles.precio}>${producto.precio}</span>
                        <span className={styles.stock}>Stock: {producto.stock}</span>
                    </div>
                    <div className={styles.acciones}>
                        <button
                            type="button"
                            onClick={() => onEditar(producto)}
                            className={styles.btnEditar}
                        >Editar</button>
                        <button
                            type="button"
                            onClick={() => onEliminar(producto.id)}
                            className={styles.btnEliminar}
                        >Eliminar</button>
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default ListadoProductos;