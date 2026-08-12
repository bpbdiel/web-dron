const STORAGE_KEY = 'aeroestructura:pending-leads'

export async function createLead(lead) {
  const endpoint = import.meta.env.VITE_LEADS_ENDPOINT

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    })

    if (!response.ok) {
      throw new Error(`No se pudo registrar la solicitud (${response.status})`)
    }

    return { remote: true }
  }

  const pending = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  pending.push({ ...lead, createdAt: new Date().toISOString() })
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pending))
  return { remote: false }
}
