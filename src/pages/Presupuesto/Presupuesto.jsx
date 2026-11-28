import { useState } from 'react'
import { ArrowRight, ChevronRight, Settings2, X } from 'lucide-react'
import FinanceIcon from '../../components/FinanceIcon/FinanceIcon.jsx'
import { budgetCategories, cop } from '../../data/finance.js'
import './Presupuesto.css'

const initialRules = [
  { id: 'saving', icon: 'savings', tone: 'sage', title: 'Ahorrar 20% de cada ingreso', description: 'Los agentes separan automáticamente el 20% de cada ingreso.', enabled: true },
  { id: 'approval', icon: 'payment', tone: 'blue', title: 'Pedir aprobación sobre $200.000', description: 'Te notifican para aprobación en gastos mayores a $200.000 COP.', enabled: true },
  { id: 'limit', icon: 'budget', tone: 'green', title: 'Límite mensual', description: 'Cada agente tiene un límite de $500.000 COP al mes.', enabled: true },
  { id: 'alerts', icon: 'bell', tone: 'blue', title: 'Avisar movimientos inusuales', description: 'Te alertan sobre transacciones atípicas o fuera de lo normal.', enabled: true },
]

export default function Presupuesto() {
  const [categories, setCategories] = useState(budgetCategories)
  const [rules, setRules] = useState(initialRules)
  const [editing, setEditing] = useState(null)
  const [suggestions, setSuggestions] = useState(false)

  function saveLimits(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setCategories((current) => current.map((category) => {
      const value = Number(form.get(category.name))
      return value > 0 ? { ...category, limit: value } : category
    }))
    setEditing(null)
  }

  return <div className="budget-screen">
    <div className="budget-screen__intro"><h2 className="page-title">Presupuesto y reglas</h2><p className="page-subtitle">Define cuánto puede gastar y ahorrar cada agente.</p></div>
    <div className="budget-screen__columns">
      <div className="budget-screen__left"><div className="budget-screen__section-head"><h3 className="section-heading">Categorías de presupuesto</h3><button className="budget-screen__edit-link" type="button" onClick={() => setEditing('all')}>Editar todas <ArrowRight size={20} /></button></div>
        <div className="budget-screen__categories">{categories.map((category) => {
          const percent = Math.round(category.spent / category.limit * 100)
          return <article className="budget-category surface" key={category.name}><FinanceIcon name={category.icon} tone={category.tone} /><div className="budget-category__content"><h4>{category.name}</h4><p><strong>{cop(category.spent)}</strong> <span>/ {cop(category.limit)}</span></p><div className="budget-category__track"><i className={`budget-category__fill budget-category__fill--${category.color}`} style={{ width: `${Math.min(percent, 100)}%` }} /></div></div><div className="budget-category__bottom"><span className={`budget-category__percent budget-category__percent--${category.color}`}>{percent}%</span><button type="button" aria-label={`Editar ${category.name}`} onClick={() => setEditing(category.name)}><ArrowRight size={21} /></button></div></article>
        })}</div>
        <div className="budget-screen__tip surface"><FinanceIcon name="budget" tone="green" size="sm" /><div><h3>Mejora tu planificación</h3><p>Ajusta tus presupuestos y deja que tus agentes se encarguen del resto.</p>{suggestions && <small>Revisa Comida y Transporte: son las categorías más cerca de su límite.</small>}</div><button type="button" onClick={() => setSuggestions(!suggestions)}>{suggestions ? 'Ocultar sugerencias' : 'Ver sugerencias'} <ArrowRight size={19} /></button></div>
      </div>
      <aside className="budget-rules surface"><div className="budget-rules__head"><div><h3 className="section-heading">Reglas</h3><p>Establece las reglas que seguirán todos tus agentes financieros.</p></div><Settings2 size={25} /></div><div className="budget-rules__list">{rules.map((rule) => <div className="budget-rule" key={rule.id}><FinanceIcon name={rule.icon} tone={rule.tone} size="sm" /><div><strong>{rule.title}</strong><p>{rule.description}</p></div><button className={`budget-rule__switch${rule.enabled ? ' budget-rule__switch--on' : ''}`} type="button" role="switch" aria-checked={rule.enabled} aria-label={rule.title} onClick={() => setRules((current) => current.map((item) => item.id === rule.id ? { ...item, enabled: !item.enabled } : item))}><span /></button></div>)}</div><div className="budget-rules__footer"><FinanceIcon name="audit" tone="green" size="sm" /><div><strong>Tus finanzas, bajo control</strong><small>Las reglas se aplican a todos tus agentes.</small></div><ChevronRight size={22} /></div></aside>
    </div>
    {editing && <div className="budget-modal__backdrop" onMouseDown={() => setEditing(null)}><div className="budget-modal surface" role="dialog" aria-modal="true" aria-labelledby="budget-modal-title" onMouseDown={(event) => event.stopPropagation()}><button type="button" className="budget-modal__close" aria-label="Cerrar" onClick={() => setEditing(null)}><X size={20} /></button><h2 id="budget-modal-title">{editing === 'all' ? 'Editar presupuestos' : `Editar ${editing}`}</h2><p>Actualiza el límite mensual de tus categorías.</p><form onSubmit={saveLimits}>{categories.filter((item) => editing === 'all' || item.name === editing).map((item) => <label key={item.name}>{item.name}<input type="number" name={item.name} defaultValue={item.limit} min="1" /></label>)}<button type="submit">Guardar cambios <ArrowRight size={18} /></button></form></div></div>}
  </div>
}
