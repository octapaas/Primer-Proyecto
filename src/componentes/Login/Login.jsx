import { useState, useEffect } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import Alerta from "../Alerta/Alerta";
import styles from "./Login.module.css";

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
        <section className={styles.pageContainer}>
            <div className={styles.authCard}>
                <h2 className={styles.titulo}>Iniciar sesión</h2>
                <p className={styles.subtitulo}>Ingresá a tu cuenta para gestionar tus pedidos</p>

                <Alerta aviso={aviso} />

                <form onSubmit={handleLogin} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="login-email" className={styles.label}>Correo electrónico</label>
                        <input
                            id="login-email"
                            type="email"
                            placeholder="ejemplo@correo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="login-password" className={styles.label}>Contraseña</label>
                        <input
                            id="login-password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>

                    <button type="submit" className={styles.btnSubmit}>
                        Iniciar sesión
                    </button>
                </form>

                <p className={styles.footerText}>
                    ¿No tenés una cuenta?{" "}
                    <Link to="/registro" className={styles.link}>
                        Registrate aquí
                    </Link>
                </p>
            </div>
        </section>
    );
}

export default Login;