import { IconBuilding, IconTarget, IconMoney, IconRobot, IconRocket } from './Icons'

const STEPS = [
  { number: '01', Icon: IconBuilding,  title: 'Informe seu negócio',      desc: 'Conte sobre seu produto, mercado e contexto atual.' },
  { number: '02', Icon: IconTarget,    title: 'Defina seu público',        desc: 'Quem você quer alcançar e onde ele está.' },
  { number: '03', Icon: IconMoney,     title: 'Ajuste o orçamento',        desc: 'Informe sua verba e defina suas metas de resultado.' },
  { number: '04', Icon: IconRobot,     title: 'Receba a recomendação',     desc: 'A IA gera o plano de canais com proporção de investimento.' },
  { number: '05', Icon: IconRocket,    title: 'Otimize com dados',         desc: 'Acompanhe, teste e melhore com os benchmarks do seu segmento.' },
]

function StepArrow() {
  return (
    <div className="how-it-works__arrow" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M5 12 L19 12 M13 6 L19 12 L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="how-it-works fade-up">
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="how-it-works__header">
          <h2 className="how-it-works__title">Como funciona</h2>
          <div className="postit postit--green" style={{ position: 'relative', transform: 'rotate(1.5deg)', marginLeft: 16, top: 0 }}>
            simples, rápido e inteligente!
          </div>
        </div>

        <div className="how-it-works__steps fade-up--stagger">
          {STEPS.map((step, i) => (
            <>
              <article key={step.number} className="how-it-works__step">
                <div className="how-it-works__step-number mono">{step.number}</div>
                <div className="how-it-works__step-icon" aria-hidden="true">
                  <step.Icon size={32} color={i % 2 === 0 ? '#1D9BC7' : '#EA6D56'} />
                </div>
                <h3 className="how-it-works__step-title">{step.title}</h3>
                <p className="how-it-works__step-desc">{step.desc}</p>
              </article>
              {i < STEPS.length - 1 && <StepArrow key={`arrow-${i}`} />}
            </>
          ))}
        </div>
      </div>
    </section>
  )
}
