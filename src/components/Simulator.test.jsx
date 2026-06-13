import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import Simulator from './Simulator'

beforeEach(() => {
  sessionStorage.clear()
})

describe('Simulator form', () => {
  it('submit button is disabled when form is empty', () => {
    render(<Simulator />)
    expect(screen.getByRole('button', { name: /Gerar minha recomendação/i })).toBeDisabled()
  })

  it('submit button enables after all 8 required fields are filled', () => {
    render(<Simulator />)
    const btn = screen.getByRole('button', { name: /Gerar minha recomendação/i })
    expect(btn).toBeDisabled()

    // getAllByRole('combobox') returns selects in DOM order:
    // [0]=segmento, [1]=tipoNegocio, [2]=margemLucro, [3]=estagioNegocio, then Bloco2/3 selects
    const combos = screen.getAllByRole('combobox')
    fireEvent.change(combos[0], { target: { value: 'educacao' } })
    fireEvent.change(combos[1], { target: { value: 'produto_digital' } })
    fireEvent.change(screen.getByPlaceholderText('R$ 0,00'), { target: { value: '100000' } })
    fireEvent.change(combos[2], { target: { value: '20_35' } })
    fireEvent.change(screen.getByPlaceholderText('Ex: 10'), { target: { value: '5' } })
    fireEvent.change(combos[3], { target: { value: 'crescimento' } })
    // objetivo is a pill — click it by its label text
    fireEvent.click(screen.getByText('🛒 Vendas diretas'))
    // orcamento slider starts at 500, already valid

    expect(btn).not.toBeDisabled()
  })

  it('site warning appears when Não is selected and disappears when Sim is selected', () => {
    render(<Simulator />)
    expect(screen.queryByText(/Sem site, algumas plataformas/i)).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Não' }))
    expect(screen.getByText(/Sem site, algumas plataformas/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Sim' }))
    expect(screen.queryByText(/Sem site, algumas plataformas/i)).not.toBeInTheDocument()
  })

  it('Bloco 4 reveals and hides when Modo Avançado is toggled', () => {
    render(<Simulator />)
    const toggle = screen.getByRole('button', { name: /Modo Avançado/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
