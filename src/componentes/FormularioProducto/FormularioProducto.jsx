import styles from './FormularioProducto.module.css';

function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen, subiendoImagen = false, modoEdicion = false, onCancelar }) {
    return (
        <form onSubmit={manejarEnvio} className={styles.formulario}>

            <h3 className={styles.tituloForm}>
                {modoEdicion ? "Editar producto" : "Agregar nuevo producto"}
            </h3>

            <div className={styles.campo}>
                <label htmlFor="id" className={styles.label}>ID:</label>
                <input
                    id="id"
                    type="text"
                    name="id"
                    value={datosForm.id}
                    onChange={manejarCambio}
                    disabled={modoEdicion}
                    className={styles.input}
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="nombre" className={styles.label}>Nombre:</label>
                <input
                    id="nombre"
                    type="text"
                    name="nombre"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    className={styles.input}
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="precio" className={styles.label}>Precio:</label>
                <input
                    id="precio"
                    type="number"
                    name="precio"
                    value={datosForm.precio}
                    onChange={manejarCambio}
                    min="0.01"
                    step="0.01"
                    className={styles.input}
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="stock" className={styles.label}>Stock:</label>
                <input
                    id="stock"
                    type="number"
                    name="stock"
                    value={datosForm.stock}
                    onChange={manejarCambio}
                    min="0"
                    step="1"
                    className={styles.input}
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="imagen">Imagen del producto:</label>
                <input
                    key={datosForm.imagen}
                    id="imagen"
                    type="file"
                    accept="image/*"
                    onChange={manejarCambioImagen}
                    disabled={subiendoImagen}
                    className={styles.fileInput}
                />

                {subiendoImagen && <p className={styles.subiendoTexto}>Subiendo imagen. Por favor, esperá un segundo...</p>}

                {datosForm.imagen && (
                    <div className={styles.previewBox}>
                        <img
                            src={datosForm.imagen}
                            alt="Vista previa"
                            className={styles.previewImg}
                        />
                    </div>
                )}
            </div>


            <div className={styles.campo}>
                <label htmlFor="detalles" className={styles.label}>Detalles técnicos:</label>
                <textarea
                    id="detalles"
                    name="detalles"
                    value={datosForm.detalles}
                    onChange={manejarCambio}
                    className={styles.textarea}
                    rows="3"
                />
            </div>

            <div className={styles.checkboxRow}>
                <input
                    id="destacado"
                    type="checkbox"
                    name="destacado"
                    checked={datosForm.destacado}
                    onChange={manejarCambio}
                    className={styles.checkbox}
                />
                <label htmlFor="destacado" className={styles.checkboxLabel}>Producto destacado:</label>
            </div>

            <div className={styles.botonesForm}>
                <button type="submit" disabled={subiendoImagen} className={styles.btnGuardar}>
                    {subiendoImagen
                        ? "Subiendo imagen..."
                        : modoEdicion ? "Actualizar producto" : "Guardar producto"}
                </button>

                {modoEdicion && (
                    <button type="button" onClick={onCancelar} className={styles.btnCancelar}>
                        Cancelar edición
                    </button>
                )}
            </div>
        </form>
    );
}

export default FormularioProducto;