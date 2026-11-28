import { Link } from 'react-router-dom'
import { ArrowRight, Check, CreditCard, Info, X } from 'lucide-react'
import './ApprovalCard.css'

export default function ApprovalCard({ approval, onApprovalChange, showLink = true }) {
  const pending = approval === 'pending'
  return (
    <section className="approval-card surface" aria-labelledby="approval-title">
      <div className="approval-card__heading"><span className="approval-card__count">{pending ? '1' : '0'}</span><h2 className="section-heading" id="approval-title">Pendientes de aprobación</h2>{showLink && <Link className="text-link" to="/aprobaciones">Ver todas <ArrowRight size={20} /></Link>}</div>
      {pending ? (
        <div className="approval-card__body">
          <span className="approval-card__icon"><CreditCard size={43} strokeWidth={2.3} /></span>
          <div className="approval-card__copy"><h3>Transferencia a ahorro</h3><strong>$300.000 COP</strong><p>El agente quiere separar el 20% de tu ingreso mensual.</p><small><Info size={16} fill="currentColor" />Regla aplicada: Ahorro del 20%</small></div>
          <div className="approval-card__actions"><button type="button" className="approval-card__approve" onClick={() => onApprovalChange('approved')}><Check size={17} />Aprobar</button><button type="button" className="approval-card__reject" onClick={() => onApprovalChange('rejected')}><X size={17} />Rechazar</button></div>
        </div>
      ) : <p className="approval-card__empty">{approval === 'approved' ? 'Transferencia aprobada en esta demostración.' : 'Transferencia rechazada en esta demostración.'} No tienes aprobaciones pendientes.</p>}
    </section>
  )
}
