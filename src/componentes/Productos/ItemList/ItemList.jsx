import Item from "../Item/Item";
import styles from "./ItemList.module.css";

function ItemList({ productos, mensaje }) {
    return (
        <section className={styles.seccion}>
            {mensaje && <h1 className={styles.titulo}>{mensaje}</h1>}
            
            <div className={styles.container}>
                {productos.map((producto) => (
                    <Item
                        key={producto.id}
                        id={producto.id}
                        nombre={producto.nombre}
                        precio={producto.precio}
                        stock={producto.stock}
                        imagen={producto.imagen}
                    />
                ))}
            </div>
        </section>
    );
}

export default ItemList;
