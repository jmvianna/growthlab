import { cpaMaximo, investimentoMinimo, MARGEM_MAP, formatBRL, parseCents, centsToReais } from '../../utils/calculos'
import { Term, TOOLTIPS } from '../Tooltip'
import { IconBuilding } from '../Icons'

const SEGMENTOS = [
  { value: '', label: 'Selecione o segmento' },
  { value: 'educacao', label: 'Educação / Infoprodutos' },
  { value: 'moda', label: 'Moda e vestuário' },
  { value: 'saude', label: 'Saúde e bem-estar' },
  { value: 'beleza', label: 'Beleza e cosméticos' },
  { value: 'alimentacao', label: 'Alimentação / Food' },
  { value: 'tecnologia', label: 'Tecnologia / SaaS' },
  { value: 'financas', label: 'Finanças e investimentos' },
  { value: 'servicos_locais', label: 'Serviços locais' },
  { value: 'imoveis', label: 'Imóveis' },
  { value: 'b2b', label: 'B2B / Empresas' },
  { value: 'ecommerce', label: 'E-commerce geral' },
  { value: 'entretenimento', label: 'Entretenimento' },
  { value: 'outro', label: 'Outro' },
]

const TIPOS_NEGOCIO = [
  { value: '', label: 'Selecione o tipo' },
  { value: 'produto_fisico', label: 'Produto físico' },
  { value: 'produto_digital', label: 'Produto digital / Infoproduto' },
  { value: 'servico_local', label: 'Serviço local presencial' },
  { value: 'servico_online', label: 'Serviço online remoto' },
  { value: 'saas', label: 'SaaS / Software' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'app', label: 'App mobile' },
  { value: 'consultoria', label: 'Consultoria / Mentoria' },
  { value: 'b2b', label: 'B2B / Empresas' },
]

const MARGENS = [
  { value: '', label: 'Selecione a margem' },
  { value: 'abaixo_20', label: 'Abaixo de 20%' },
  { value: '20_35', label: '20% a 35%' },
  { value: '35_50', label: '35% a 50%' },
  { value: '50_70', label: '50% a 70%' },
  { value: 'acima_70', label: 'Acima de 70%' },
]

const ESTAGIOS = [
  { value: '', label: 'Selecione o estágio' },
  { value: 'iniciando', label: 'Iniciando (0–6 meses)' },
  { value: 'crescimento', label: 'Em crescimento (6m–2 anos)' },
  { value: 'consolidado', label: 'Consolidado (2–5 anos)' },
  { value: 'escalando', label: 'Escalando (5+ anos)' },
]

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

function FieldHint({ children }) {
  if (!children) return null
  return <span className="form-field__hint">{children}</span>
}

export default function Bloco1({ data, touched, onChange, onBlur }) {
  const ticketReais = centsToReais(data.ticketMedioCents)
  const margemNum = MARGEM_MAP[data.margemLucro] || 0
  const cpa = cpaMaximo(ticketReais, margemNum)
  const metaNum = parseInt(data.metaClientes) || 0
  const invMin = investimentoMinimo(metaNum, cpa)

  const ticketDisplay = data.ticketMedioCents
    ? centsToReais(data.ticketMedioCents).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    : ''

  const handleTicketChange = (e) => {
    const cents = parseCents(e.target.value)
    onChange('ticketMedioCents', cents)
  }

  const errors = {
    segmento:      touched.segmento      && !data.segmento      ? 'Selecione um segmento' : '',
    tipoNegocio:   touched.tipoNegocio   && !data.tipoNegocio   ? 'Selecione o tipo de negócio' : '',
    ticketMedio:   touched.ticketMedio   && !data.ticketMedioCents ? 'Informe o ticket médio' : '',
    margemLucro:   touched.margemLucro   && !data.margemLucro   ? 'Selecione a margem de lucro' : '',
    metaClientes:  touched.metaClientes  && !data.metaClientes  ? 'Informe a meta de clientes' : '',
    estagioNegocio:touched.estagioNegocio && !data.estagioNegocio ? 'Selecione o estágio do negócio' : '',
  }

  return (
    <div className="form-block">
      <div className="form-block__header">
        <span className="form-block__icon" aria-hidden="true"><IconBuilding size={22} color="white" /></span>
        <h3 className="form-block__title">Sobre o Negócio</h3>
      </div>

      {/* Campo 1 — Segmento */}
      <div className="form-field">
        <FieldLabel required>Segmento / Nicho</FieldLabel>
        <select
          className={`form-field__select${errors.segmento ? ' form-field__input--error' : ''}`}
          value={data.segmento}
          onChange={(e) => onChange('segmento', e.target.value)}
          onBlur={() => onBlur('segmento')}
        >
          {SEGMENTOS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <FieldError message={errors.segmento} />

        <div className={`slide-down${data.segmento === 'outro' ? ' slide-down--open' : ''}`}>
          <div style={{ paddingTop: 10 }}>
            <textarea
              className="form-field__textarea"
              placeholder="Descreva o seu nicho com detalhes…"
              value={data.segmentoOutro}
              onChange={(e) => onChange('segmentoOutro', e.target.value)}
              rows={2}
            />
          </div>
        </div>
      </div>

      {/* Campo 2 — Tipo de Negócio */}
      <div className="form-field">
        <FieldLabel required>Tipo de Negócio</FieldLabel>
        <select
          className={`form-field__select${errors.tipoNegocio ? ' form-field__input--error' : ''}`}
          value={data.tipoNegocio}
          onChange={(e) => onChange('tipoNegocio', e.target.value)}
          onBlur={() => onBlur('tipoNegocio')}
        >
          {TIPOS_NEGOCIO.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <FieldError message={errors.tipoNegocio} />
      </div>

      {/* Campo 3 — Ticket Médio */}
      <div className="form-field">
        <FieldLabel required>Ticket Médio</FieldLabel>
        <input
          type="text"
          inputMode="numeric"
          className={`form-field__input${errors.ticketMedio ? ' form-field__input--error' : ''}`}
          value={ticketDisplay}
          onChange={handleTicketChange}
          onBlur={() => onBlur('ticketMedio')}
          placeholder="R$ 0,00"
        />
        <FieldError message={errors.ticketMedio} />
        <FieldHint>
          <Term id="CPA">CPA</Term> máximo estimado:{' '}
          <strong>{cpa > 0 ? formatBRL(cpa) : '—'}</strong>
        </FieldHint>
      </div>

      {/* Campo 4 — Margem de Lucro */}
      <div className="form-field">
        <FieldLabel required>Margem de Lucro</FieldLabel>
        <select
          className={`form-field__select${errors.margemLucro ? ' form-field__input--error' : ''}`}
          value={data.margemLucro}
          onChange={(e) => onChange('margemLucro', e.target.value)}
          onBlur={() => onBlur('margemLucro')}
        >
          {MARGENS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <FieldError message={errors.margemLucro} />
      </div>

      {/* Campo 5 — Meta de Clientes */}
      <div className="form-field">
        <FieldLabel required>Meta de Novos Clientes por Mês</FieldLabel>
        <input
          type="number"
          min="1"
          className={`form-field__input${errors.metaClientes ? ' form-field__input--error' : ''}`}
          value={data.metaClientes}
          onChange={(e) => onChange('metaClientes', e.target.value)}
          onBlur={() => onBlur('metaClientes')}
          placeholder="Ex: 10"
        />
        <FieldError message={errors.metaClientes} />
        <FieldHint>
          Investimento mínimo estimado:{' '}
          <strong>{invMin > 0 ? formatBRL(invMin) : '—'}</strong>
        </FieldHint>
      </div>

      {/* Campo 6 — Estágio do Negócio */}
      <div className="form-field">
        <FieldLabel required>Estágio do Negócio</FieldLabel>
        <select
          className={`form-field__select${errors.estagioNegocio ? ' form-field__input--error' : ''}`}
          value={data.estagioNegocio}
          onChange={(e) => onChange('estagioNegocio', e.target.value)}
          onBlur={() => onBlur('estagioNegocio')}
        >
          {ESTAGIOS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <FieldError message={errors.estagioNegocio} />
      </div>
    </div>
  )
}
