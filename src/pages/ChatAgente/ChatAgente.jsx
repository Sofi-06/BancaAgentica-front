import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, MoreHorizontal, Paperclip, Send, Sparkles, X } from 'lucide-react'
import FinanceIcon from '../../components/FinanceIcon/FinanceIcon.jsx'
import StatusBadge from '../../components/StatusBadge/StatusBadge.jsx'
import ApiState from '../../components/ApiState/ApiState.jsx'
import { api, useApi } from '../../api.js'
import './ChatAgente.css'

export default function ChatAgente() {
  const state = useApi('/chat')
  return <ApiState state={state}>{(data) => <ChatView data={data} />}</ApiState>
}

function ChatView({ data }) {
  const [messages, setMessages] = useState(data.messages)
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(data.rule.confirmed)
  const [editing, setEditing] = useState(false)
  const [percent, setPercent] = useState(data.rule.percent)
  const [menu, setMenu] = useState(false)

  async function sendMessage(event) {
    event.preventDefault()
    const text = message.trim()
    if (!text || sending) return
    setSending(true); setError('')
    try {
      const reply = await api('/chat', { method: 'POST', body: { text } })
      setMessages((current) => [...current, reply.user, reply.agent])
      setMessage('')
    } catch (err) { setError(err.message) } finally { setSending(false) }
  }

  async function saveRule(body) {
    setError('')
    try { return await api('/chat/rule', { method: 'PUT', body }) } catch (err) { setError(err.message); return null }
  }

  return <div className="chat-screen"><section className="chat-screen__panel surface" aria-label="Conversación con Savings Agent"><div className="chat-screen__header"><Link className="chat-screen__back" to="/agentes" aria-label="Volver a mis agentes"><ArrowLeft size={23} /></Link><FinanceIcon name="savings" tone="sage" size="sm" /><div><h2>Savings Agent <StatusBadge>Activo</StatusBadge></h2><p>Ahorra automáticamente según tus reglas.</p></div><div className="chat-screen__menu-wrap"><button type="button" aria-label="Opciones de conversación" onClick={() => setMenu(!menu)}><MoreHorizontal size={23} /></button>{menu && <div className="chat-screen__menu"><Link to="/agentes">Ver mis agentes <ArrowRight size={16} /></Link></div>}</div></div>
      <div className="chat-screen__conversation">{messages.map((item) => item.from === 'user' ? <div className="chat-message chat-message--user" key={item.id}><p>{item.text}</p><time>{item.time} ✓✓</time></div> : <div className="chat-message chat-message--agent" key={item.id}><FinanceIcon name="savings" tone="sage" size="xs" /><div><p>{item.text}</p><time>{item.time}</time></div></div>)}
        <div className="chat-rule"><FinanceIcon name="payment" tone="peach" /><div><h3>{confirmed ? `Regla confirmada: Ahorro ${percent}%` : `Regla creada: Ahorro ${percent}%`}</h3><p>Separar el {percent}% de cada ingreso recibido y moverlo a tu cuenta de ahorro.</p><div><button type="button" onClick={async () => { if (await saveRule({ confirmed: true })) setConfirmed(true) }}>{confirmed ? 'Confirmada ✓' : 'Confirmar'}</button><button type="button" onClick={() => setEditing(true)}>Editar</button></div></div></div>
      </div>
      <div className="chat-screen__bottom"><div className="chat-screen__suggestions">{['¿Qué pasa si cambia mi ingreso?', 'Muéstrame mis reglas', 'Quiero una regla diferente'].map((suggestion) => <button key={suggestion} type="button" onClick={() => setMessage(suggestion)}>{suggestion}</button>)}</div>{error && <p className="action-error" role="alert">{error}</p>}<form className="chat-screen__composer" onSubmit={sendMessage}><button type="button" aria-label="Adjuntar archivo" title="Adjuntos disponibles al conectar el servicio"><Paperclip size={24} /></button><input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Escribe un mensaje..." aria-label="Escribe un mensaje" /><button type="submit" aria-label="Enviar mensaje" disabled={sending}><Send size={22} /></button></form></div>
    </section>
    <aside className="chat-screen__side"><section className="chat-agent surface"><h2 className="section-heading">Tu agente activo</h2><div className="chat-agent__profile"><FinanceIcon name="savings" tone="sage" size="lg" /><div><h3>Savings Agent</h3><StatusBadge>Activo</StatusBadge><p>Ahorra automáticamente según tus reglas.</p></div></div><div className="chat-agent__tags"><span>Ahorro</span><span>Metas</span><span>Rendimiento</span></div><div className="chat-agent__rules"><div><h3>Tus reglas (2)</h3><Link className="text-link" to="/presupuesto">Ver todas <ArrowRight size={18} /></Link></div><Link to="/presupuesto"><FinanceIcon name="payment" tone="peach" size="sm" /><span><strong>Ahorro {percent}%</strong><small>Separa el {percent}% de cada ingreso</small></span><StatusBadge>Activa</StatusBadge><ArrowRight size={17} /></Link><Link to="/presupuesto"><FinanceIcon name="budget" tone="blue" size="sm" /><span><strong>Meta de ahorro</strong><small>$400.000 / $1.000.000</small></span><StatusBadge>Activa</StatusBadge><ArrowRight size={17} /></Link></div></section>
      <section className="chat-stats surface"><div className="chat-stats__head"><h2 className="section-heading">Estadísticas de este agente</h2><span>Este mes ⌄</span></div><div className="chat-stats__row"><FinanceIcon name="up" tone="sage" size="sm" /><span><strong>$300.000 COP</strong><small>Ahorrado automáticamente</small></span></div><div className="chat-stats__row"><FinanceIcon name="budget" tone="blue" size="sm" /><span><strong>5</strong><small>Movimientos realizados</small></span></div><div className="chat-stats__row"><FinanceIcon name="target" tone="peach" size="sm" /><span><strong>{percent}%</strong><small>De tus ingresos separados</small></span></div><div className="chat-stats__notice"><Sparkles size={27} /><span><strong>Tu agente está trabajando</strong><small>Monitorea tus ingresos y ahorra por ti.</small></span><span className="chat-stats__bars" aria-hidden="true"><i /><i /><i /></span></div></section></aside>
    {editing && <div className="chat-edit__backdrop" onMouseDown={() => setEditing(false)}><div className="chat-edit surface" role="dialog" aria-modal="true" aria-labelledby="chat-edit-title" onMouseDown={(event) => event.stopPropagation()}><button type="button" onClick={() => setEditing(false)} aria-label="Cerrar"><X size={20} /></button><h2 id="chat-edit-title">Editar regla de ahorro</h2><p>Elige el porcentaje que quieres separar.</p><form onSubmit={async (event) => { event.preventDefault(); const form = new FormData(event.currentTarget); const value = Number(form.get('percent')); if (await saveRule({ percent: value })) { setPercent(value); setConfirmed(false); setEditing(false) } }}><label>Porcentaje de cada ingreso<input type="number" name="percent" min="1" max="100" defaultValue={percent} /></label><button type="submit">Guardar regla</button></form></div></div>}
  </div>
}
