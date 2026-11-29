import { useCallback, useEffect, useState } from 'react'

// En desarrollo usa el backend local; el build usa Render. VITE_API_URL puede sobrescribir ambos.
export const API_URL = (import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3000/api/front' : 'https://fincrew-b4u7.onrender.com/api/front')).replace(/\/$/, '')
const TIMEOUT_MS = 90000 // el plan gratis se duerme: la primera llamada puede tardar ~50 s

export const getAuthToken = () => sessionStorage.getItem('fincrew_token') || localStorage.getItem('fincrew_token')
export function saveAuthToken(token, remember) {
  clearAuthToken()
  ;(remember ? localStorage : sessionStorage).setItem('fincrew_token', token)
}
export function clearAuthToken() {
  localStorage.removeItem('fincrew_token')
  sessionStorage.removeItem('fincrew_token')
}

export async function api(path, options = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(`${API_URL}${path}`, {
      method: options.method || 'GET',
      headers: {
        ...(options.body ? { 'content-type': 'application/json' } : {}),
        ...(getAuthToken() ? { authorization: `Bearer ${getAuthToken()}` } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    })
    const text = await response.text()
    let data = null
    try { data = text ? JSON.parse(text) : null } catch { /* respuesta no JSON */ }
    if (!response.ok) {
      if (response.status === 401 && !path.startsWith('/auth/login')) window.dispatchEvent(new Event('fincrew:session-expired'))
      if (response.status === 404 && path.startsWith('/auth/')) throw new Error('La API conectada aún no tiene el acceso publicado. Inicia el backend actualizado o despliega sus cambios.')
      throw new Error(typeof data?.error === 'string' ? data.error : `Error ${response.status}`)
    }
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
