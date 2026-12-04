import styles from './Footer.module.css';

function Footer() {  
    return (  
        <footer className={styles.footer}>
            <div className={styles.contenido}>
                <p className={styles.copyright}>&copy; 2026 - Mi Aplicación React.</p>
                <p className={styles.disclaimer}>
                    Proyecto académico sin fines de lucro. Las marcas y logotipos mencionados pertenecen a sus respectivos dueños y se utilizan únicamente con fines ilustrativos.
                </p> 
            </div>
        </footer>  
    );  
}  

export default Footer;