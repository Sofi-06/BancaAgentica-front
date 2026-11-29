import { useEffect, useState } from 'react'
import './Categorizar.css'

const CHOICES = ['comida', 'transporte', 'suscripciones']

function money(amount, currency) {
  const n = Math.round(Number(amount) || 0).toLocaleString('es-CO')
  return currency ? `${n} ${currency}` : n
}

async function demoToken() {
  const saved = sessionStorage.getItem('fincrew-token')
  if (saved) return saved
  const res = await fetch('/api/front/auth/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: 'demo@fincrew.app', password: 'Demo1234' }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.token) throw new Error(data.error || 'No pude entrar con la cuenta demo.')
  sessionStorage.setItem('fincrew-token', data.token)
  return data.token
}

export default function Categorizar() {
  const [pending, setPending] = useState([])
  const [assigned, setAssigned] = useState([])
  const [choices, setChoices] = useState(CHOICES)
  const [status, setStatus] = useState('loading')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState('')

  async function load() {
    const [pendingRes, assignedRes] = await Promise.all([
      fetch('/api/merchants/pending'),
      fetch('/api/merchants'),
    ])
    if (!pendingRes.ok || !assignedRes.ok) throw new Error('El agente no respondió.')
    const pendingJson = await pendingRes.json()
    const assignedJson = await assignedRes.json()
    setPending(pendingJson.merchants ?? [])
    setChoices(pendingJson.choices?.length ? pendingJson.choices : CHOICES)
    setAssigned(assignedJson.assigned ?? [])
    setStatus('ready')
  }

  useEffect(() => {
    load().catch(() => setStatus('down'))
  }, [])

  async function categorize(merchant, category, suggestion) {
    setBusy(merchant.merchant + category)
    setNotice('')
    try {
      const token = await demoToken()
      const res = await fetch('/api/merchants/categorize', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
        body: JSON.stringify({ merchant: merchant.label, category, suggestion }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.status === 401) sessionStorage.removeItem('fincrew-token')
      if (!res.ok) throw new Error(typeof data.error === 'string' ? data.error : 'No se guardó la categoría.')
      await load()
      setNotice(`${merchant.label} quedó en ${category}. Los próximos movimientos de ese comercio usan esa categoría.`)
    } catch (error) {
      setNotice(error.message || 'No se guardó la categoría.')
    } finally {
      setBusy('')
    }
  }

  if (status === 'loading') return <div className="classify"><p className="page-subtitle">Buscando comercios sin categoría…</p></div>
  if (status === 'down') return <div className="classify"><h2 className="page-title">Categorizar comercios</h2><p className="page-subtitle">No llegué al agente. Con el backend en el puerto 3000, esta pantalla muestra los movimientos que Belo dejó sin categoría.</p></div>

  return <div className="classify">
    <div>
      <h2 className="page-title">Categorizar comercios</h2>
      <p className="page-subtitle">Si el movimiento ya trae categoría, se usa esa. Si no, aquí ves el comercio y los datos que Belo sí devolvió, y tú decides si entra en comida, transporte o suscripciones.</p>
    </div>
    {notice && <p className="classify__notice surface">{notice}</p>}
    <section>
      <h3 className="section-heading">Sin categoría</h3>
      {pending.length === 0
        ? <p className="muted">No hay comercios pendientes. Los que ya tenían categoría siguen contando en el presupuesto.</p>
        : <div className="classify__list">{pending.map((merchant) => <article className="classify-card surface" key={merchant.merchant}>
          <div>
            <h4>{merchant.label}</h4>
            <p>{merchant.suggestion ? `Pista por el nombre: ${merchant.suggestion}. No se aplicó sola.` : 'Belo no trajo categoría para este comercio.'}</p>
          </div>
          <ul>{merchant.movements.map((move) => <li key={move.txId}>{move.date || 'sin fecha'} · {move.movementType || 'movimiento'} · {money(move.amount, move.currency)}</li>)}</ul>
          <div className="classify-card__actions">{choices.map((choice) => <button key={choice} type="button" disabled={busy === merchant.merchant + choice} onClick={() => categorize(merchant, choice, merchant.suggestion)}>{choice}</button>)}</div>
        </article>)}</div>}
    </section>
    <section>
      <h3 className="section-heading">Ya clasificados por ti</h3>
      {assigned.length === 0
        ? <p className="muted">Cuando clasifiques un comercio, queda aquí con sus movimientos.</p>
        : <div className="classify__list">{assigned.map((merchant) => <article className="classify-card surface" key={merchant.merchant}>
          <div><h4>{merchant.movements[0]?.description || merchant.merchant}</h4><p>{merchant.category} · lo decidió {merchant.decided_by}</p></div>
          <ul>{merchant.movements.map((move) => <li key={move.txId}>{move.date || 'sin fecha'} · {move.movementType || 'movimiento'} · {money(move.amount, move.currency)}</li>)}</ul>
        </article>)}</div>}
    </section>
  </div>
}
