import { useState, useEffect } from 'react'
import { IconGear, IconPeople, IconBarChart, IconTarget, IconSparkle } from './Icons'

const STEPS = [
  { Icon: IconGear,     label: 'Analisando segmento e produto' },
  { Icon: IconPeople,   label: 'Cruzando dados de público' },
  { Icon: IconBarChart, label: 'Calculando benchmarks por plataforma' },
  { Icon: IconTarget,   label: 'Gerando distribuição de orçamento' },
  { Icon: IconSparkle,  label: 'Finalizando recomendação' },
]

export default function LoadingScreen({ visible }) {
  const [activeStep, setActiveStep] = useState(-1)

  useEffect(() => {
    if (!visible) {
      setActiveStep(-1)
      return
    }
    const timers = STEPS.map((_, i) => setTimeout(() => setActiveStep(i), i * 800))
    return () => timers.forEach(clearTimeout)
  }, [visible])

  if (!visible) return null

  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-screen__inner">
        <div className="loading-screen__logo" aria-hidden="true">
          <img src="/logo.png" alt="GrowthLab" className="loading-screen__logo-icon" />
          <span className="loading-screen__logo-text">GrowthLab</span>
        </div>
        <div className="loading-screen__spinner" aria-hidden="true" />
        <h2 className="loading-screen__title">Analisando seu perfil…</h2>
        <div className="loading-screen__steps">
          {STEPS.map(({ Icon, label }, i) => (
            <div
              key={i}
              className={`loading-step${i <= activeStep ? ' loading-step--active' : ''}`}
            >
              <span className="loading-step__icon" aria-hidden="true">
                <Icon size={18} color={i <= activeStep ? '#1D9BC7' : '#aaa'} />
              </span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
