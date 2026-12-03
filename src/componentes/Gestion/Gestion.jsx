import { useEffect, useState } from "react";
import { readProductos, crearProducto, actualizarProducto, eliminarProducto } from "../../services/productosServices";
import ListadoProductos from "../ListadoProductos/ListadoProductos";
import FormularioProducto from "../FormularioProducto/FormularioProducto";
import { subirImagen } from "../../services/imagenesServices";
import styles from "./Gestion.module.css";

const estadoInicialForm = {
    id: "",
    nombre: "",
    precio: "",
    stock: "",
    imagen: "",
    descripcion: "",
    destacado: false,
};

function Gestion() {
    const [productos, setProductos] = useState([]);

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    const [datosForm, setDatosForm] = useState(estadoInicialForm);

    const [productoAEditar, setProductoAEditar] = useState(null);

    const [subiendoImagen, setSubiendoImagen] = useState(false);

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
                descripcion: productoAEditar.descripcion ?? "",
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

            alert("Producto eliminado correctamente.");

        } catch (error) {
            console.error(error);
            alert("No se pudo eliminar el producto.");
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
            descripcion: datosForm.descripcion.trim(),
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
            alert("Verifique los datos ingresados.");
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

                alert("Producto actualizado correctamente.");

            } else {

                const creado = await crearProducto(producto);

                if (!creado) {
                    alert("Ya existe un producto con ese ID.");
                    return;
                }

                setProductos((prev) => [...prev, creado]);

                alert("Producto creado correctamente.");
            }

            setDatosForm(estadoInicialForm);

        } catch (error) {
            console.error(error);
            alert("No se pudo guardar el producto.");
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
            alert("Error al subir la imagen. Por favor, intentá nuevamente.");
        } finally {
            setSubiendoImagen(false);
        }
    };


    const modoEdicion = Boolean(productoAEditar);

    if (cargando) {
        return <p>Cargando productos, por favor espere...</p>;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className={styles.container}>
            <h2>Gestión de productos</h2>
            <h2>Agregar nuevo producto</h2>
            <FormularioProducto datosForm={datosForm} manejarCambio={manejarCambio} manejarEnvio={manejarEnvio} manejarCambioImagen={manejarCambioImagen} subiendoImagen={subiendoImagen} modoEdicion={modoEdicion} onCancelar={cancelarEdicion} />
            <h2>Lista de productos</h2>
            <ListadoProductos productos={productos} onEditar={manejarEditar} onEliminar={manejarEliminar} />
        </div>
    );

}

export default Gestion;