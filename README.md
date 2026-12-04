# 🎮 Digital Fun — Tienda de Juegos Digitales

Aplicación web de comercio electrónico (*e-commerce*) desarrollada con **React** y **Firebase**, orientada a la venta de claves digitales de videojuegos multiplataforma. Incluye catálogo dinámico, carrito de compras con cupones de descuento, autenticación de usuarios con roles y panel de administración CRUD.

---

## ✨ Funcionalidades Principales

* **Inicio con Carrusel Destacado:** Vista principal con banner promocional y carrusel interactivo tipo *Bento Grid* (adaptable a formato vertical en dispositivos móviles).
* **Catálogo y Detalle de Productos:** Listado completo de juegos con control de stock en tiempo real y vista individual con descripción detallada y selector de cantidades.
* **Carrito de Compras y Checkout:** Gestión persistente de ítems mediante Context API, validación de stock máximo, aplicación de cupones de descuento porcentual y generación de comprobante de compra con código de orden.
* **Autenticación y Roles de Usuario:** Registro e inicio de sesión mediante **Firebase Authentication**, con perfil de usuario personalizado y protección de rutas según el rol (`admin` o cliente).
* **Panel de Administración (CRUD):**
  * **Gestión de Productos:** Creación, edición, eliminación y subida de imágenes de portada directamente desde la interfaz.
  * **Gestión de Cupones:** Creación y eliminación de códigos promocionales activos con confirmación integrada.
* **Sección de Socios:** Listado dinámico de *partners* comerciales cargado desde Firestore.
* **Diseño Responsivo (*Mobile-First*):** Interfaz oscura con acentos de alto contraste maquetada con **CSS Modules**, **Flexbox** y **Media Queries**.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** React (Hooks: `useState`, `useEffect`, `useContext`), React Router DOM.
* **Estilos:** CSS Modules con variables globales (`:root`), Flexbox y Media Queries.
* **Backend as a Service (BaaS):** Firebase (Authentication y Cloud Firestore).
* **Empaquetador:** Vite.

---

## 📋 Requisitos Previos

Antes de comenzar, asegurate de tener instalado en tu computadora:

* [Node.js](https://nodejs.org) (versión 18 o superior recomendada).
* **npm** (incluido junto con Node.js) o **yarn**.
* **Git** para clonar el repositorio.

---

## 🚀 Instalación y Ejecución en Entorno Local

Seguí estos pasos para correr el proyecto en tu máquina:

### 1. Clonar el repositorio
```bash
git clone https://github.com
```

### 2. Ingresar a la carpeta del proyecto
```bash
cd TU_REPOSITORIO
```

### 3. Instalar las dependencias
```bash
npm install
```

### 4. Configurar variables de entorno (Firebase)
Si el proyecto utiliza un archivo `.env` para las credenciales de Firebase, creá un archivo `.env` en la raíz del proyecto con las siguientes claves (reemplazando los valores con los de tu proyecto en Firebase Console):

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```
*(Nota: Si las credenciales están configuradas directamente en `src/firebase/config.js`, este paso no es necesario).*

### 5. Iniciar el servidor de desarrollo
```bash
npm run dev
```

Una vez ejecutado el comando, abrí tu navegador en la dirección que indica la terminal (por defecto **`http://localhost:5173`**).

---

## 📁 Estructura del Proyecto

```text
src/
├── components/
│   ├── Alerta/              # Notificaciones dinámicas de éxito y error
│   ├── Cart/                # Carrito de compras, cupones y comprobante
│   ├── EquipoContainer/     # Lógica de carga de socios comerciales
│   ├── EquipoList/          # Grilla responsiva de socios
│   ├── Footer/              # Pie de página institucional
│   ├── FormularioProducto/  # Formulario de alta y edición de productos
│   ├── Gestion/             # Panel de administración de productos
│   ├── GestionCupones/      # Panel de administración de cupones
│   ├── Header/              # Barra de navegación y contador del carrito
│   ├── Inicio/              # Portada y carrusel de destacados
│   ├── Item/                # Tarjeta individual de producto en tienda
│   ├── ItemDescripcion/     # Vista de detalle de producto
│   ├── ItemList/            # Grilla responsiva de catálogo
│   ├── ItemListContainer/   # Contenedor principal de la tienda
│   ├── ListadoProductos/    # Lista administrativa con acciones CRUD
│   ├── Login/               # Inicio de sesión, registro y perfil
│   └── TarjetaEquipo/       # Tarjeta individual de socio
├── Context/
│   ├── AuthContext.jsx      # Estado global de sesión y roles de usuario
│   └── CartContext.jsx      # Estado global del carrito de compras
└── services/                # Conexión y consultas CRUD a Firebase
```

---

## 📜 Scripts Disponibles

* `npm run dev`: Levanta el entorno de desarrollo local con recarga rápida.
* `npm run build`: Genera la versión optimizada para producción en la carpeta `dist/`.
* `npm run preview`: Previsualiza localmente la build de producción.

---

## 📄 Nota Académica

Este proyecto fue desarrollado con fines estrictamente educativos y sin fines de lucro. Todas las marcas, logotipos e imágenes de videojuegos pertenecen a sus respectivos propietarios.

