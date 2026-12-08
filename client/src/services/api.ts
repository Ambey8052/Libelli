import type { Content, CreatorLeadInput, LeadInput } from '@/types'

// In dev, Vite proxies /api to the Express server (vite.config.ts). In production set VITE_API_URL.
const BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? ''

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}/api${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...init?.headers },
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw Object.assign(new Error(body.message ?? `Request failed (${res.status})`), { status: res.status, fields: body.fields })
  return body as T
}

export const getContent = (signal?: AbortSignal) => request<Content>('/content', { signal })
export const sendLead = (lead: LeadInput) => request<{ ok: true; id: string }>('/leads', { method: 'POST', body: JSON.stringify(lead) })
export const sendCreatorLead = (lead: CreatorLeadInput) => request<{ ok: true; id: string }>('/creators', { method: 'POST', body: JSON.stringify(lead) })
