import Item from './componentes/Productos/Item/Item'
import ItemListContainer from './componentes/Productos/ItemListContainer/ItemListContainer'
import Layout from './componentes/Layout/Layout'
import './App.css'
import EquipoContainer from './componentes/Equipo/EquipoContainer/EquipoContainer'
import FormularioContainer from './componentes/FormularioContainer/FormularioContainer'
import { Route, Routes } from 'react-router-dom'
import ItemDescripcion from './componentes/Productos/ItemDescripcion/ItemDescripcion'
import Cart from './componentes/Cart/Cart'
import Gestion from './componentes/Gestion/Gestion'

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<ItemListContainer />} />

          <Route path="/tienda" element={<ItemListContainer />} />

          <Route path="/contacto" element={<EquipoContainer />} />

          <Route path="/gestion" element={<Gestion />} />

          <Route path="*" element={<h1>404 - Página no encontrada</h1>} />

          <Route path="/tienda/:id" element={<ItemDescripcion />} />

          <Route path="/carrito" element={<Cart />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
