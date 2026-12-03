

function TarjetaEquipo({ id, nombre, detalles, rol, logo, email }) {

    return (
        <div>
            <div>
                <img src={logo} alt={nombre} style={{ width: '100px', height: '100px', objectFit: 'cover' }}/>
                <h3>{nombre}</h3>
            </div>
            <p>{rol}</p>
            <p>{detalles}</p>
            <p>E-mail de Contacto: {email}</p>
        </div>
    );
}

export default TarjetaEquipo;