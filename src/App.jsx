import Item from './componentes/Productos/Item/Item'
import ItemListContainer from './componentes/Productos/ItemListContainer/ItemListContainer'
import Layout from './componentes/Layout/Layout'
import './App.css'
import EquipoContainer from './componentes/Equipo/EquipoContainer/EquipoContainer'
import FormularioContainer from './componentes/FormularioContainer/FormularioContainer'
import { Route, Routes, Link } from 'react-router-dom'
import Inicio from './componentes/Inicio/Inicio'
import ItemDescripcion from './componentes/Productos/ItemDescripcion/ItemDescripcion'
import Cart from './componentes/Cart/Cart'
import Gestion from './componentes/Gestion/Gestion'
import Login from './componentes/Login/Login'
import AccesoDenegado from './componentes/Login/AccesoDenegado'
import Registro from './componentes/Login/Registro'
import Perfil from './componentes/Login/Perfil'
import ProtectedRoute from './componentes/ProtectedRoute/ProtectedRoute'
import GestionCupones from './componentes/Gestion/GestionCupones'

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />

          <Route path="/tienda" element={<ItemListContainer />} />

          <Route path="/contacto" element={<EquipoContainer />} />

          <Route
            path="/gestion"
            element={
              <ProtectedRoute rolesPermitidos={["admin"]}>
                <Gestion />
              </ProtectedRoute>
            } />

          <Route
            path="/admin/cupones"
            element={
              <ProtectedRoute rolesPermitidos={["admin"]}>
                <GestionCupones />
              </ProtectedRoute>
            } />

          <Route path="*" element={
            <div className="notFoundContainer">
              <div className="notFoundCard">
                <span className="notFoundCodigo">404</span>
                <h2>Página no encontrada</h2>
                <p>La ruta a la que intentaste entrar no existe o fue movida.</p>
                <Link to="/" className="notFoundBoton">
                  Volver al Inicio
                </Link>
              </div>
            </div>
          } />
          
          <Route path="/tienda/:id" element={<ItemDescripcion />} />

          <Route path="/carrito" element={<Cart />} />

          <Route path="/login" element={<Login />} />

          <Route path="/registro" element={<Registro />} />

          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            } />

          <Route path="/acceso-denegado" element={<AccesoDenegado />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
