import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { RecuerdoProvider } from './context/RecuerdoContext'
import { AccesoEntrevistadores } from './pages/AccesoEntrevistadores'
import { ArchivoHistorico } from './pages/ArchivoHistorico'
import { ArchivoVivo } from './pages/ArchivoVivo'
import { Inicio } from './pages/Inicio'
import { ReconstruirRecuerdo } from './pages/ReconstruirRecuerdo'
import { SeleccionImagen } from './pages/SeleccionImagen'

export default function App() {
  return (
    <RecuerdoProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path="archivo-historico" element={<ArchivoHistorico />} />
            <Route path="acceso" element={<AccesoEntrevistadores />} />
            <Route path="reconstruir" element={<ReconstruirRecuerdo />} />
            <Route path="seleccion-imagen" element={<SeleccionImagen />} />
            <Route path="archivo-vivo" element={<ArchivoVivo />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </RecuerdoProvider>
  )
}
