import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import styles from "./Login.module.css";

const Registro = () => {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const { signup } = useAuth();

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await signup(email, password);
            navigate("/");

        } catch (error) {
            setError(
                "No se pudo crear la cuenta. Verificá los datos."
            );
            console.error(error);
        }
    };

    return (
        <section className={styles.pageContainer}>
            <div className={styles.authCard}>
                <h2 className={styles.titulo}>Crear cuenta</h2>
                <p className={styles.subtitulo}>Registrate para empezar a comprar tus juegos</p>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="reg-email" className={styles.label}>Correo electrónico</label>
                        <input
                            id="reg-email"
                            type="email"
                            placeholder="ejemplo@correo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="reg-password" className={styles.label}>Contraseña</label>
                        <input
                            id="reg-password"
                            type="password"
                            placeholder="Mínimo 6 caracteres"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={styles.input}
                            required
                            minLength={6}
                        />
                    </div>

                    {error && <p className={styles.errorText}>{error}</p>}

                    <button type="submit" className={styles.btnSubmit}>
                        Registrarse
                    </button>
                </form>

                <p className={styles.footerText}>
                    ¿Ya tenés una cuenta?{" "}
                    <Link to="/login" className={styles.link}>
                        Iniciá sesión
                    </Link>
                </p>
            </div>
        </section>
    );

};

export default Registro;