import { useEffect, useState } from "react";
import { readProductos, crearProducto, actualizarProducto, eliminarProducto } from "../../services/productosServices";
import ListadoProductos from "../ListadoProductos/ListadoProductos";
import FormularioProducto from "../FormularioProducto/FormularioProducto";
import Alerta from "../Alerta/Alerta";
import { subirImagen } from "../../services/imagenesServices";
import styles from "./Gestion.module.css";

const estadoInicialForm = {
    id: "",
    nombre: "",
    precio: "",
    stock: "",
    imagen: "",
    detalles: "",
    destacado: false,
};

function Gestion() {
    const [productos, setProductos] = useState([]);

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    const [datosForm, setDatosForm] = useState(estadoInicialForm);

    const [productoAEditar, setProductoAEditar] = useState(null);

    const [subiendoImagen, setSubiendoImagen] = useState(false);

    const [aviso, setAviso] = useState(null);

    const mostrarAviso = (texto, tipo = "exito") => {
        setAviso({ texto, tipo });
        setTimeout(() => setAviso(null), 3500);
    };


    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const datos = await readProductos();
                setProductos(datos);
            } catch (error) {
                setError(error.message);
            } finally {
                setCargando(false);
            }
        };

        cargarProductos();

    }, []);

    useEffect(() => {
        if (productoAEditar) {
            setDatosForm({
                id: productoAEditar.id,
                nombre: productoAEditar.nombre ?? "",
                precio: String(productoAEditar.precio ?? ""),
                stock: String(productoAEditar.stock ?? ""),
                imagen: productoAEditar.imagen ?? "",
                detalles: productoAEditar.detalles ?? "",
                destacado: productoAEditar.destacado ?? false
            });
        } else {
            setDatosForm(estadoInicialForm);
        }
    }, [productoAEditar]);


    const manejarCambio = (evento) => {
        const { name, value, type, checked } = evento.target;

        setDatosForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const manejarEditar = (producto) => {
        setProductoAEditar({ ...producto });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const cancelarEdicion = () => {
        setProductoAEditar(null);
    };

    const manejarEliminar = async (id) => {

        const confirmar = window.confirm(
            "¿Desea eliminar este producto? Esta acción no se puede deshacer."
        );

        if (!confirmar) {
            return;
        }

        try {
            await eliminarProducto(id);

            setProductos((prev) =>
                prev.filter((prod) => prod.id !== id)
            );

            if (productoAEditar?.id === id) {
                setProductoAEditar(null);
            }

            mostrarAviso("Producto eliminado correctamente.", "exito");

        } catch (error) {
            console.error(error);
            mostrarAviso("No se pudo eliminar el producto.", "error");
        }
    };

    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        const precioTexto = String(datosForm.precio).trim();
        const stockTexto = String(datosForm.stock).trim();

        const producto = {
            id: datosForm.id.trim(),
            nombre: datosForm.nombre.trim(),
            precio: Number(datosForm.precio),
            stock: Number(datosForm.stock),
            imagen: datosForm.imagen.trim(),
            detalles: datosForm.detalles.trim(),
            destacado: datosForm.destacado
        };

        if (
            !producto.id ||
            !producto.nombre ||
            datosForm.precio.trim() === "" ||
            !Number.isFinite(producto.precio) ||
            producto.precio <= 0 ||
            datosForm.stock.trim() === "" ||
            !Number.isInteger(producto.stock) ||
            producto.stock < 0

        ) {
            mostrarAviso("Verifique los datos ingresados.", "error");
            return;
        }

        try {
            if (productoAEditar) {

                const actualizado = await actualizarProducto(producto);

                setProductos((prev) =>
                    prev.map((prod) =>
                        prod.id === actualizado.id ? actualizado : prod
                    )
                );

                setProductoAEditar(null);

                mostrarAviso("Producto actualizado correctamente.", "exito");

            } else {

                const creado = await crearProducto(producto);

                if (!creado) {
                    mostrarAviso("Ya existe un producto con ese ID.", "error");
                    return;
                }

                setProductos((prev) => [...prev, creado]);

                mostrarAviso("Producto creado correctamente.", "exito");
            }

            setDatosForm(estadoInicialForm);

        } catch (error) {
            console.error(error);
            mostrarAviso("No se pudo guardar el producto.", "error");
        }
    };

    const manejarCambioImagen = async (evento) => {
        const archivo = evento.target.files[0];
        if (!archivo) return;

        setSubiendoImagen(true);

        try {
            const urlImagen = await subirImagen(archivo);

            setDatosForm((prev) => ({
                ...prev,
                imagen: urlImagen
            }));
        } catch (error) {
            console.error(error);
            mostrarAviso("Error al subir la imagen. Por favor, intentá nuevamente.", "error");
        } finally {
            setSubiendoImagen(false);
        }
    };


    const modoEdicion = Boolean(productoAEditar);

    if (cargando) {
        return (
            <div className={styles.estadoContainer}>
                <div className={styles.spinner}></div>
                <p className={styles.textoCargando}>Cargando productos, por favor espere...</p>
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

    return (
        <section className={styles.container}>
            <h1 className={styles.tituloPrincipal}>Gestión de productos</h1>
            <Alerta aviso={aviso} />
            <div className={styles.panelLayout}>
                <div className={styles.columnaForm}>
                    <FormularioProducto datosForm={datosForm} manejarCambio={manejarCambio} manejarEnvio={manejarEnvio} manejarCambioImagen={manejarCambioImagen} subiendoImagen={subiendoImagen} modoEdicion={modoEdicion} onCancelar={cancelarEdicion} />
                </div>
                <div className={styles.columnaLista}>
                    <h2 className={styles.subtituloLista}>Lista de productos ({productos.length})</h2>
                    <ListadoProductos productos={productos} onEditar={manejarEditar} onEliminar={manejarEliminar} />
                </div>
            </div>
        </section>
    );

}

export default Gestion;