import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight, Bot, ChartNoAxesColumnIncreasing, CheckSquare2, ChevronDown, House, Menu, PieChart, Settings2, Sparkles, Store, X } from 'lucide-react'
import './Navbar.css'

const links = [
  { to: '/', label: 'Inicio', icon: House, end: true },
  { to: '/agentes', label: 'Mis Agentes', icon: Bot },
  { to: '/aprobaciones', label: 'Aprobaciones', icon: CheckSquare2, count: true },
  { to: '/presupuesto', label: 'Presupuesto', icon: PieChart },
  { to: '/categorizar', label: 'Categorizar', icon: Store },
  { to: '/actividad', label: 'Actividad', icon: ChartNoAxesColumnIncreasing },
  { to: '/configuracion', label: 'Configuración', icon: Settings2 },
]

export default function Navbar({ pendingCount }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="mobile-nav">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)} aria-label="Fincrew, ir al inicio"><span className="brand__symbol" aria-hidden="true">✦</span><span>fincrew.</span></NavLink>
        <button className="mobile-nav__toggle" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
      {open && <button type="button" className="nav-scrim" aria-label="Cerrar menú" onClick={() => setOpen(false)} />}
      <aside className={`sidebar${open ? ' sidebar--open' : ''}`}>
        <NavLink to="/" className="brand sidebar__brand" onClick={() => setOpen(false)} aria-label="Fincrew, ir al inicio"><span className="brand__symbol" aria-hidden="true">✦</span><span>fincrew.</span></NavLink>
        <nav className="sidebar__nav" aria-label="Navegación principal">
          {links.map(({ to, label, icon: Icon, end, count }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `sidebar__link${isActive ? ' sidebar__link--active' : ''}`}>
              <Icon size={25} strokeWidth={2.1} aria-hidden="true" /><span>{label}</span>{count && pendingCount > 0 && <span className="sidebar__badge">{pendingCount}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar__bottom">
          <div className="sidebar__promo"><Sparkles size={18} fill="currentColor" aria-hidden="true" /><h2>Tu equipo financiero con IA</h2><p>Automatiza, ahorra y toma el control.</p><NavLink to="/agentes" onClick={() => setOpen(false)}>Conocer más <ArrowRight size={17} /></NavLink></div>
          <NavLink to="/configuracion" className="sidebar__profile" onClick={() => setOpen(false)}><img className="sidebar__avatar" src="/images/sofia-avatar.png" alt="" /><span>Sofía R.</span><ChevronDown size={20} aria-hidden="true" /></NavLink>
        </div>
      </aside>
    </>
  )
}
