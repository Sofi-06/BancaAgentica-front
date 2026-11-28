import { useEffect, useState } from 'react'
import './ApiState.css'

// Muestra carga / error con reintento mientras llega la respuesta del backend.
export default function ApiState({ state, children }) {
  const { data, loading, error, reload } = state
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    if (!loading) { setSlow(false); return undefined }
    const timer = setTimeout(() => setSlow(true), 3000)
    return () => clearTimeout(timer)
  }, [loading])

  if (data) return children(data)
  if (error) return <div className="api-state api-state--error" role="alert"><strong>No pudimos cargar los datos</strong><p>{error} Si el servidor estaba dormido, vuelve a intentar en unos segundos.</p><button type="button" onClick={reload}>Reintentar</button></div>
  return <div className="api-state" role="status"><span className="api-state__spinner" aria-hidden="true" /><strong>Cargando…</strong>{slow && <p>Despertando el servidor, puede tardar hasta un minuto la primera vez.</p>}</div>
}
