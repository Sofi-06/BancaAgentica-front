async function token() {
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

export async function api(path, options = {}) {
  const auth = await token()
  const res = await fetch(path, {
    ...options,
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + auth, ...(options.headers || {}) },
  })
  const data = await res.json().catch(() => ({}))
  if (res.status === 401) sessionStorage.removeItem('fincrew-token')
  if (!res.ok) throw new Error(typeof data.error === 'string' ? data.error : 'El agente no respondió.')
  return data
}

export const cop = (amount) => '$' + Math.round(Number(amount) || 0).toLocaleString('es-CO')
