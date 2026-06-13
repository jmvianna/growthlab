const LOCALIZACOES = [
  { value: '', label: 'Selecione a localização' },
  { value: 'local', label: 'Local — minha cidade' },
  { value: 'regional', label: 'Regional — meu estado' },
  { value: 'nacional', label: 'Nacional — Brasil inteiro' },
  { value: 'internacional', label: 'Internacional' },
]

import { Term } from '../Tooltip'
import { IconGear } from '../Icons'

function FieldLabel({ children }) {
  return <label className="form-field__label">{children}</label>
}

export default function BlocoAvancado({ data, onChange }) {
  return (
    <div className="form-block form-block--advanced">
      <div className="form-block__header">
        <span className="form-block__icon" aria-hidden="true"><IconGear size={22} color="#1D9BC7" /></span>
        <h3 className="form-block__title">Dados Avançados</h3>
        <span className="advanced-badge">Modo Avançado</span>
      </div>

      {/* Campo 21 — CAC Desejado */}
      <div className="form-field">
        <FieldLabel><Term id="CAC">CAC</Term> Desejado</FieldLabel>
        <input
          type="number"
          min="0"
          className="form-field__input"
          value={data.cacDesejado}
          onChange={(e) => onChange('cacDesejado', e.target.value)}
          placeholder="Deixe em branco para calcular automaticamente"
        />
      </div>

      {/* Campo 22 — LTV Estimado */}
      <div className="form-field">
        <FieldLabel><Term id="LTV">LTV</Term> Estimado</FieldLabel>
        <input
          type="number"
          min="0"
          className="form-field__input"
          value={data.ltv}
          onChange={(e) => onChange('ltv', e.target.value)}
          placeholder="Deixe em branco se não souber"
        />
      </div>

      {/* Campo 23 — Margem Percentual */}
      <div className="form-field">
        <FieldLabel>Margem de Lucro Percentual</FieldLabel>
        <div className="range-slider">
          <div className="range-slider__value">{data.margemPercentual}%</div>
          <input
            type="range"
            className="range-slider__track"
            min="0"
            max="100"
            step="1"
            value={data.margemPercentual}
            style={{
              background: `linear-gradient(to right, #1D9BC7 ${data.margemPercentual}%, rgba(29,155,199,0.18) ${data.margemPercentual}%)`,
            }}
            onChange={(e) => onChange('margemPercentual', Number(e.target.value))}
          />
          <div className="range-slider__labels">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Campo 24 — Localização */}
      <div className="form-field">
        <FieldLabel>Localização do Público</FieldLabel>
        <select
          className="form-field__select"
          value={data.localizacao}
          onChange={(e) => onChange('localizacao', e.target.value)}
        >
          {LOCALIZACOES.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {/* Campo 25 — Contexto Adicional */}
      <div className="form-field">
        <FieldLabel>Contexto Adicional</FieldLabel>
        <textarea
          className="form-field__textarea"
          rows={3}
          value={data.contextoAdicional}
          onChange={(e) => onChange('contextoAdicional', e.target.value)}
          placeholder="Ex: lançamento de produto, promoção sazonal, concorrência muito forte, evento especial…"
          style={{ resize: 'vertical' }}
        />
      </div>
    </div>
  )
}
