import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const navItems = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/archivo-historico', label: 'Archivo Histórico', end: false },
  { to: '/acceso', label: 'Acceso Entrevistadores', end: false },
  { to: '/reconstruir', label: 'Reconstruir Recuerdo', end: false },
  { to: '/seleccion-imagen', label: 'Selección de Imagen', end: false },
  { to: '/archivo-vivo', label: 'Archivo Vivo', end: false },
]

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__mark" aria-hidden="true" />
        <div>
          <h1 className="sidebar__title">VESTIGIO</h1>
          <p className="sidebar__subtitle">Archivo de memoria</p>
        </div>
      </div>

      <nav className="sidebar__nav" aria-label="Navegación principal">
        <ul>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <footer className="sidebar__footer">
        <p>Memoria viva · Preservación histórica</p>
      </footer>
    </aside>
  )
}
