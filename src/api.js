import { useCallback, useEffect, useState } from 'react'

// Backend de Fincrew (datos simulados). Se puede cambiar con VITE_API_URL al compilar.
export const API_URL = (import.meta.env.VITE_API_URL || 'https://fincrew-b4u7.onrender.com/api/front').replace(/\/$/, '')
const TIMEOUT_MS = 90000 // el plan gratis se duerme: la primera llamada puede tardar ~50 s

export async function api(path, options = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(`${API_URL}${path}`, {
      method: options.method || 'GET',
      headers: options.body ? { 'content-type': 'application/json' } : undefined,
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    })
    const text = await response.text()
    let data = null
    try { data = text ? JSON.parse(text) : null } catch { /* respuesta no JSON */ }
    if (!response.ok) throw new Error(typeof data?.error === 'string' ? data.error : `Error ${response.status}`)
    return data
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('El servidor tardó demasiado en responder.')
    if (error instanceof TypeError) throw new Error('No se pudo conectar con el servidor.')
    throw error
  } finally {
    clearTimeout(timer)
  }
}

export function useApi(path) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const load = useCallback(() => {
    let active = true
    setState((current) => ({ ...current, loading: true, error: null }))
    api(path).then(
      (data) => active && setState({ data, loading: false, error: null }),
      (error) => active && setState((current) => ({ ...current, loading: false, error: error.message })),
    )
    return () => { active = false }
  }, [path])
  useEffect(() => load(), [load])
  return { ...state, reload: load, setData: (data) => setState((current) => ({ ...current, data })) }
}
