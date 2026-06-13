import { describe, it, expect } from 'vitest'
import { cpaMaximo, investimentoMinimo } from './calculos'

describe('cpaMaximo', () => {
  it('calcula corretamente com valores normais', () => {
    expect(cpaMaximo(2000, 40)).toBe(240)
  })

  it('retorna 0 quando ticketMedio é 0', () => {
    expect(cpaMaximo(0, 40)).toBe(0)
  })

  it('retorna 0 quando margem é 0', () => {
    expect(cpaMaximo(2000, 0)).toBe(0)
  })

  it('retorna 0 quando ambos são 0', () => {
    expect(cpaMaximo(0, 0)).toBe(0)
  })

  it('calcula com ticket de R$500 e margem 20%', () => {
    expect(cpaMaximo(500, 20)).toBe(30)
  })

  it('calcula com margem acima de 70% (usando 75)', () => {
    expect(cpaMaximo(1000, 75)).toBe(225)
  })
})

describe('investimentoMinimo', () => {
  it('calcula corretamente com valores normais', () => {
    expect(investimentoMinimo(10, 240)).toBe(2400)
  })

  it('retorna 0 quando metaClientes é 0', () => {
    expect(investimentoMinimo(0, 240)).toBe(0)
  })

  it('retorna 0 quando cpaMax é 0', () => {
    expect(investimentoMinimo(10, 0)).toBe(0)
  })

  it('retorna 0 quando ambos são 0', () => {
    expect(investimentoMinimo(0, 0)).toBe(0)
  })

  it('calcula com meta de 50 clientes e CPA de R$150', () => {
    expect(investimentoMinimo(50, 150)).toBe(7500)
  })
})
