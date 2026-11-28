import { Link } from 'react-router-dom'
import { Activity, ArrowDown, ArrowRight, ArrowUp, CreditCard } from 'lucide-react'
import { activities } from '../../data/dashboard.js'
import './ActivityList.css'

const icons = { up: ArrowUp, payment: CreditCard, down: ArrowDown }

export default function ActivityList({ full = false }) {
  return (
    <section className={`activity-list surface${full ? ' activity-list--full' : ''}`} aria-labelledby="activity-title">
      <div className="activity-list__heading"><Activity size={27} strokeWidth={2.4} /><h2 className="section-heading" id="activity-title">Actividad reciente</h2>{full && <Link className="text-link" to="/">Inicio <ArrowRight size={18} /></Link>}</div>
      <div className="activity-list__rows">
        {activities.map((item) => {
          const Icon = icons[item.icon]
          return <div className="activity-list__row" key={item.title}>
            <span className={`activity-list__icon activity-list__icon--${item.tone}`}><Icon size={28} strokeWidth={2.6} /></span>
            <span className="activity-list__copy"><strong>{item.title}</strong><span>{item.detail}</span></span>
            <time>{item.time}</time>
          </div>
        })}
      </div>
    </section>
  )
}
