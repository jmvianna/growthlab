export function cpaMaximo(ticketMedio, margem) {
  if (!ticketMedio || !margem) return 0
  return ticketMedio * (margem / 100) * 0.3
}

export function investimentoMinimo(metaClientes, cpaMax) {
  if (!metaClientes || !cpaMax) return 0
  return metaClientes * cpaMax
}

export const MARGEM_MAP = {
  abaixo_20: 15,
  '20_35':   27.5,
  '35_50':   42.5,
  '50_70':   60,
  acima_70:  75,
}

export function formatBRL(value) {
  if (!value && value !== 0) return '—'
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function parseCents(raw) {
  const digits = String(raw).replace(/\D/g, '')
  return digits ? parseInt(digits, 10) : 0
}

export function centsToReais(cents) {
  return cents / 100
}
