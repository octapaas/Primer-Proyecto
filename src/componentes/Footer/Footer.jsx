import EquipoContainer from "../Equipo/EquipoContainer/EquipoContainer";
import styles from './Footer.module.css';

function Footer() {  
    return (  
        <footer className={styles.footer}>
            <p>&copy; 2026 - Mi Aplicación React. </p>
            <p>Proyecto académico sin fines de lucro. Las marcas y logotipos mencionados pertenecen a sus respectivos dueños y se utilizan únicamente con fines ilustrativos.</p> 
        </footer>  
    );  
}  
export default Footer;