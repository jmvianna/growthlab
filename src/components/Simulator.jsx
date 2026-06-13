import { useState, useEffect } from 'react'
import { IconGear } from './Icons'
import Bloco1 from './simulador/Bloco1'
import Bloco2 from './simulador/Bloco2'
import Bloco3 from './simulador/Bloco3'
import BlocoAvancado from './simulador/BlocoAvancado'
import LoadingScreen from './LoadingScreen'
import PlanoDeMidia from './resultado/PlanoDeMidia'
import { buildPrompt, callWithFallback, localFallback } from '../services/groqApi'
import { saveSimulation } from '../services/history'

export const FORM_INITIAL = {
  // Bloco 1
  segmento:          '',
  segmentoOutro:     '',
  tipoNegocio:       '',
  ticketMedioCents:  0,
  margemLucro:       '',
  metaClientes:      '',
  estagioNegocio:    '',
  // Bloco 2
  faixaEtaria:       '',
  genero:            '',
  cicloCompra:       '',
  b2bOuB2c:          '',
  criativos:         [],
  conscienciaMarca:  '',
  temSite:           null,
  temPixel:          '',
  // Bloco 3
  objetivo:          '',
  prazoCampanha:     '',
  faseFunil:         '',
  baseRemarketing:   '',
  historicoAnuncios: '',
  orcamento:         500,
  // Bloco Avançado (optional)
  cacDesejado:       '',
  ltv:               '',
  margemPercentual:  50,
  localizacao:       '',
  contextoAdicional: '',
}

function isFormValid(data) {
  return Boolean(
    data.segmento &&
    data.tipoNegocio &&
    data.ticketMedioCents > 0 &&
    data.margemLucro &&
    data.metaClientes &&
    data.estagioNegocio &&
    data.objetivo &&
    data.orcamento > 0
  )
}

export default function Simulator({ onPlanoDeMidia, reloadEntry }) {
  const [formData, setFormData] = useState(FORM_INITIAL)
  const [touched, setTouched] = useState({})
  const [advancedMode, setAdvancedMode] = useState(() => {
    try { return sessionStorage.getItem('growthlab_advanced') === 'true' } catch { return false }
  })
  const [apiKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [planoDeMidia, setPlanoDeMidia] = useState(null)

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }))
  }

  const handleReset = () => {
    setFormData(FORM_INITIAL)
    setTouched({})
    setPlanoDeMidia(null)
  }

  const toggleAdvanced = () => {
    setAdvancedMode(prev => {
      const next = !prev
      try { sessionStorage.setItem('growthlab_advanced', String(next)) } catch {}
      return next
    })
  }

  useEffect(() => {
    if (!reloadEntry) return
    setFormData(reloadEntry.formData)
    setPlanoDeMidia(null)
    setTouched({})
    const el = document.querySelector('#simulador')
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
  }, [reloadEntry])

  const handleSubmit = async () => {
    if (!isFormValid(formData)) return
    setLoading(true)
    setPlanoDeMidia(null)
    try {
      const prompt = buildPrompt(formData)
      const plano = await callWithFallback(prompt, apiKey, formData)
      saveSimulation(formData, plano)
      setPlanoDeMidia(plano)
      onPlanoDeMidia?.(plano)
    } catch {
      const fallback = localFallback(formData)
      saveSimulation(formData, fallback)
      setPlanoDeMidia(fallback)
      onPlanoDeMidia?.(fallback)
    } finally {
      setLoading(false)
      setTimeout(() => {
        const el = document.querySelector('#resultado')
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }

  const canSubmit = isFormValid(formData) && !loading

  return (
    <>
      <LoadingScreen visible={loading} />

      <section id="simulador" className="simulator paper-texture fade-up">
        <div className="simulator__header">
          <h2 className="form-col__title">Simulador de Tráfego Pago</h2>
          <p className="form-col__subtitle">
            Preencha os campos abaixo para receber sua projeção personalizada.
          </p>
        </div>

        <div className="simulator__inner">

          {/* ── Left column — Form ── */}
          <div className="form-col">
            <Bloco1
              data={formData}
              touched={touched}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <Bloco2
              data={formData}
              onChange={handleChange}
            />

            <Bloco3
              data={formData}
              touched={touched}
              onChange={handleChange}
            />

            {/* Modo Avançado toggle */}
            <button
              type="button"
              className={`advanced-toggle${advancedMode ? ' advanced-toggle--on' : ''}`}
              onClick={toggleAdvanced}
              aria-expanded={advancedMode}
            >
              <span className="advanced-toggle__label">
                <span aria-hidden="true"><IconGear size={16} color="var(--accent-dark)" /></span>
                <span>Modo Avançado</span>
                <span className="advanced-toggle__badge">Opcional</span>
              </span>
              <span className={`advanced-toggle__switch${advancedMode ? ' advanced-toggle__switch--on' : ''}`} aria-hidden="true" />
            </button>

            <div className={`slide-down--lg${advancedMode ? ' slide-down--open' : ''}`}>
              <BlocoAvancado data={formData} onChange={handleChange} />
            </div>

            <div className="form-col__actions">
              <button
                type="button"
                className="btn-submit"
                disabled={!canSubmit}
                aria-disabled={!canSubmit}
                onClick={handleSubmit}
              >
                Gerar minha recomendação →
              </button>
              <div className="form-col__footer-links">
                <button
                  type="button"
                  className="btn-reset"
                  onClick={handleReset}
                >
                  ↺ Limpar campos
                </button>
                <span className="form-col__trust">
                  ✓ Análise completa em segundos · Gratuito · Sem cadastro
                </span>
              </div>
            </div>
          </div>

          {/* ── Right column — Result ── */}
          <div id="resultado" className="result-col">
            {!planoDeMidia ? (
              <div className="result-placeholder">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <circle cx="40" cy="40" r="36" stroke="var(--border-color)" strokeWidth="2"/>
                  <path d="M40 16 L40 40 L56 40" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="40" cy="40" r="4" fill="var(--text-muted)" opacity="0.4"/>
                  <text x="40" y="46" textAnchor="middle" fill="var(--text-muted)" fontSize="18" fontFamily="Space Mono" opacity="0.4">?</text>
                </svg>
                <h3 className="result-placeholder__title">Seu plano de mídia aparece aqui</h3>
                <p className="result-placeholder__desc">
                  Preencha o formulário ao lado e clique em "Gerar minha recomendação"
                  para receber a análise completa.
                </p>
              </div>
            ) : (
              <PlanoDeMidia plano={planoDeMidia} />
            )}
          </div>

        </div>
      </section>
    </>
  )
}
