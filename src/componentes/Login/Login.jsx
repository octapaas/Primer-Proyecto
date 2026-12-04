import { useState, useEffect } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import Alerta from "../Alerta/Alerta";

function Login() {
    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const auth = getAuth();

    const navigate = useNavigate();

    const { user } = useAuth();

    const [aviso, setAviso] = useState(null);

    const mostrarAviso = (texto, tipo = "exito") => {
        setAviso({ texto, tipo });
        setTimeout(() => setAviso(null), 3500);
    };


    useEffect(() => {
        if (user) {
            navigate("/perfil");
        }
    }, [user, navigate]);

    const handleLogin = (e) => {
        e.preventDefault();

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;

                console.log("Usuario logueado:", user);
                navigate("/perfil");
            })
            .catch((error) => {
                console.error("Error en login:", error.code);
                mostrarAviso("No se pudo iniciar sesión.", "error");
            });
    };

    return (
        <>
            <Alerta aviso={aviso} />
            <h2>Iniciar sesión</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Iniciar sesión
                </button>
            </form>
            <p>
                ¿No tenés una cuenta?
                <Link to="/registro">Registrate aquí</Link>
            </p>
        </>
    );

}

export default Login;