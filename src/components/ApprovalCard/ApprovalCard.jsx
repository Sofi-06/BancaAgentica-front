import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, CreditCard, Info, X } from 'lucide-react'
import './ApprovalCard.css'

export default function ApprovalCard({ pending = [], onDecide, showLink = true }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const item = pending[0]

  async function decide(decision) {
    setBusy(true); setError('')
    try { await onDecide(item.id, decision) } catch (err) { setError(err.message) } finally { setBusy(false) }
  }

  return (
    <section className="approval-card surface" aria-labelledby="approval-title">
      <div className="approval-card__heading"><span className="approval-card__count">{pending.length}</span><h2 className="section-heading" id="approval-title">Pendientes de aprobación</h2>{showLink && <Link className="text-link" to="/aprobaciones">Ver todas <ArrowRight size={20} /></Link>}</div>
      {item ? (
        <div className="approval-card__body">
          <span className="approval-card__icon"><CreditCard size={43} strokeWidth={2.3} /></span>
          <div className="approval-card__copy"><h3>{item.title}</h3><strong>{item.amount}</strong><p>{item.description}</p><small><Info size={16} fill="currentColor" />Regla aplicada: {item.rule}</small>{error && <p className="action-error">{error}</p>}</div>
          <div className="approval-card__actions"><button type="button" className="approval-card__approve" disabled={busy} onClick={() => decide('approved')}><Check size={17} />Aprobar</button><button type="button" className="approval-card__reject" disabled={busy} onClick={() => decide('rejected')}><X size={17} />Rechazar</button></div>
        </div>
      ) : <p className="approval-card__empty">No tienes aprobaciones pendientes.</p>}
    </section>
  )
}
