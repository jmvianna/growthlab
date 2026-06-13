import PillGroup from './PillGroup'
import { formatBRL } from '../../utils/calculos'
import { Term } from '../Tooltip'
import { IconMoney, IconBulb, IconRocket } from '../Icons'

const OBJETIVOS = [
  { value: 'vendas', label: 'Vendas diretas' },
  { value: 'leads', label: 'Captação de leads' },
  { value: 'trafego', label: 'Tráfego para site' },
  { value: 'branding', label: 'Branding / Awareness' },
  { value: 'app', label: 'Instalações de App' },
  { value: 'remarketing', label: 'Remarketing' },
]

const PRAZOS = [
  { value: '', label: 'Selecione o prazo' },
  { value: '1m', label: '1 mês (teste)' },
  { value: '3m', label: '3 meses' },
  { value: '6m', label: '6 meses' },
  { value: '12m', label: '12 meses' },
  { value: 'continuo', label: 'Prazo indeterminado (contínuo)' },
]

const FASES_FUNIL = [
  { value: 'topo', label: 'Topo — Atrair novos públicos' },
  { value: 'meio', label: 'Meio — Engajar interessados' },
  { value: 'fundo', label: 'Fundo — Converter em venda' },
  { value: 'completo', label: 'Funil completo' },
]

const BASES_REMARKETING = [
  { value: '', label: 'Selecione o tamanho da base' },
  { value: 'nenhuma', label: 'Não tenho nenhuma base ainda' },
  { value: 'pequena', label: 'Pequena — até 5.000 contatos' },
  { value: 'media', label: 'Média — 5.000 a 50.000 contatos' },
  { value: 'grande', label: 'Grande — mais de 50.000 contatos' },
]

const HISTORICOS = [
  { value: '', label: 'Selecione seu histórico' },
  { value: 'nunca', label: 'Nunca anunciei' },
  { value: 'pausado', label: 'Já anunciei mas pausei há +3 meses' },
  { value: 'recente', label: 'Anuncio há menos de 6 meses' },
  { value: 'regular', label: 'Anuncio regularmente há +6 meses' },
]

const MIN_ORCAMENTO = 500
const MAX_ORCAMENTO = 100000
const STEP_ORCAMENTO = 100

function OrcamentoHint({ v }) {
  if (v < 1500) return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><IconBulb size={15} color="rgba(255,255,255,0.85)" /> Com esta verba recomendamos focar em no máximo 2 plataformas para não diluir o orçamento.</span>
  if (v <= 5000) return <span>✓ Boa verba para trabalhar 2–3 plataformas.</span>
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><IconRocket size={15} color="rgba(255,255,255,0.85)" /> Orçamento robusto — possível trabalhar mix multicanal completo.</span>
}

function FieldLabel({ children, required }) {
  return (
    <label className="form-field__label">
      {children}
      {required && <span className="form-field__required">*</span>}
    </label>
  )
}

function FieldError({ message }) {
  if (!message) return null
  return <span className="form-field__error" role="alert">{message}</span>
}

export default function Bloco3({ data, touched = {}, onChange }) {
  const orcamento = data.orcamento ?? MIN_ORCAMENTO
  const pct = ((orcamento - MIN_ORCAMENTO) / (MAX_ORCAMENTO - MIN_ORCAMENTO)) * 100
  const trackStyle = {
    background: `linear-gradient(to right, rgba(255,255,255,0.95) ${pct}%, rgba(255,255,255,0.25) ${pct}%)`,
  }

  const errors = {
    objetivo: touched.objetivo && !data.objetivo ? 'Selecione o objetivo principal' : '',
  }

  return (
    <div className="form-block">
      <div className="form-block__header">
        <span className="form-block__icon" aria-hidden="true"><IconMoney size={22} color="white" /></span>
        <h3 className="form-block__title">Orçamento e Objetivos</h3>
      </div>

      {/* Campo 15 — Objetivo Principal */}
      <div className="form-field">
        <FieldLabel required>Objetivo Principal da Campanha</FieldLabel>
        <PillGroup
          options={OBJETIVOS}
          value={data.objetivo}
          onChange={(v) => onChange('objetivo', v)}
          cols={3}
        />
        <FieldError message={errors.objetivo} />
      </div>

      {/* Campo 16 — Prazo */}
      <div className="form-field">
        <FieldLabel>Prazo da Campanha</FieldLabel>
        <select
          className="form-field__select"
          value={data.prazoCampanha}
          onChange={(e) => onChange('prazoCampanha', e.target.value)}
        >
          {PRAZOS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {/* Campo 17 — Fase do Funil */}
      <div className="form-field">
        <FieldLabel><Term id="FaseFunil">Fase do Funil</Term> Prioritária</FieldLabel>
        <PillGroup
          options={FASES_FUNIL}
          value={data.faseFunil}
          onChange={(v) => onChange('faseFunil', v)}
        />
      </div>

      {/* Campo 18 — Base de Remarketing */}
      <div className="form-field">
        <FieldLabel><Term id="BaseRemarketing">Base de Remarketing</Term></FieldLabel>
        <select
          className="form-field__select"
          value={data.baseRemarketing}
          onChange={(e) => onChange('baseRemarketing', e.target.value)}
        >
          {BASES_REMARKETING.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <span className="form-field__hint">
          <Term id="Remarketing">Remarketing</Term> exige <Term id="Pixel">Pixel</Term> ativo e uma base rastreada de visitantes.
        </span>
      </div>

      {/* Campo 19 — Histórico com Anúncios */}
      <div className="form-field">
        <FieldLabel>Histórico com Anúncios</FieldLabel>
        <select
          className="form-field__select"
          value={data.historicoAnuncios}
          onChange={(e) => onChange('historicoAnuncios', e.target.value)}
        >
          {HISTORICOS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {/* Campo 20 — Orçamento */}
      <div className="form-field">
        <FieldLabel required>Quanto quer investir por mês?</FieldLabel>
        <div className="range-slider">
          <div className="range-slider__value">{formatBRL(orcamento)}</div>
          <input
            type="range"
            className="range-slider__track"
            min={MIN_ORCAMENTO}
            max={MAX_ORCAMENTO}
            step={STEP_ORCAMENTO}
            value={orcamento}
            style={trackStyle}
            onChange={(e) => onChange('orcamento', Number(e.target.value))}
          />
          <div className="range-slider__labels">
            <span>R$ 500</span>
            <span>R$ 100k+</span>
          </div>
          <div className="range-slider__hint"><OrcamentoHint v={orcamento} /></div>
        </div>
      </div>
    </div>
  )
}
