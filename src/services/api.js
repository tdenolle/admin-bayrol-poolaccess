/**
 * Service API pour communiquer avec les routes /admin de api-bayrol-poolaccess.
 * La clé API est stockée dans le localStorage sous la clé "api_key".
 */

const BASE = '/admin'

function headers() {
  const key = localStorage.getItem('api_key') || ''
  return {
    'Content-Type': 'application/json',
    'X-API-Key': key,
  }
}

async function request(method, path, body = null) {
  const opts = { method, headers: headers() }
  if (body) opts.body = JSON.stringify(body)
  const res = await fetch(`${BASE}${path}`, opts)
  if (res.status === 401) throw new Error('Unauthorized')
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || `HTTP ${res.status}`)
  }
  return res.json()
}

// --- Errors ---
export const listErrors = () => request('GET', '/errors')
export const errorsBySerial = (serial) => request('GET', `/errors/${serial}`)
export const deleteErrorsBySerial = (serial) => request('DELETE', `/errors/${serial}`)

// --- Updates ---
export const listUpdates = () => request('GET', '/updates')
export const deleteUpdate = (serial) => request('DELETE', `/updates/${serial}`)

// --- Version ---
export const getVersion = () => request('GET', '/version')
