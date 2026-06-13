import { IconWarning } from './Icons'

const FEATURES = [
  { img: '/icons/simulador-roi.svg', title: 'Simulador de ROI', desc: 'Projeções baseadas em métricas reais.' },
  { img: '/icons/comparacao-canais.svg', title: 'Comparação entre canais', desc: 'Custos, alcance e performance.' },
  { img: '/icons/diagnostico-maturidade.svg', title: 'Diagnóstico de maturidade digital', desc: 'Avalie seu nível atual.' },
  { img: '/icons/historico-simulacoes.svg', title: 'Histórico de simulações', desc: 'Salve e compare simulações.' },
  { img: '/icons/exportar-pdf.svg', title: 'Exportar plano em PDF', desc: 'Plano completo para download.' },
  { img: '/icons/sugestoes-otimizacao.svg', title: 'Sugestões de otimização', desc: 'Insights automáticos personalizados.' },
  { img: '/icons/modo-iniciante-avancado.svg', title: 'Modo iniciante e avançado', desc: 'Adapta ao seu nível.' },
  { img: '/icons/benchmark-segmento.svg', title: 'Benchmark do segmento', desc: 'Compare com o mercado.' },
]

export default function Features() {
  return (
    <section className="features fade-up">
      <div className="features__inner">
        <div className="features__header">
          <h2 className="features__title">Funcionalidades inteligentes</h2>
          <p className="features__subtitle">
            Tudo que você precisa para tomar decisões de mídia com confiança.
          </p>
        </div>
        <div className="features__grid fade-up--stagger">
          {FEATURES.map(({ img, icon, title, desc, badge }) => (
            <article key={title} className="features__card">
              {badge && <span className="features__card-badge"><IconWarning size={11} color="white" style={{ verticalAlign: 'middle', marginRight: 3 }} />Alerta de verba</span>}
              <div className="features__card-icon" aria-hidden="true">
                {img
                  ? <img src={img} alt="" width={64} height={64} style={{ display: 'block' }} />
                  : icon
                }
              </div>
              <h3 className="features__card-title">{title}</h3>
              <p className="features__card-desc">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
