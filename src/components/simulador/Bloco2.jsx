import PillGroup from './PillGroup'
import { Term } from '../Tooltip'
import { IconPeople, IconWarning } from '../Icons'

const FAIXAS_ETARIAS = [
  { value: '', label: 'Selecione a faixa etária' },
  { value: '13_17', label: '13–17 anos' },
  { value: '18_24', label: '18–24 anos' },
  { value: '25_34', label: '25–34 anos' },
  { value: '35_44', label: '35–44 anos' },
  { value: '45_54', label: '45–54 anos' },
  { value: '55_mais', label: '55+ anos' },
  { value: 'amplo', label: 'Amplo (todas as faixas)' },
]

const CICLOS_COMPRA = [
  { value: '', label: 'Selecione o ciclo de compra' },
  { value: 'impulsivo', label: 'Impulsivo (decide na hora)' },
  { value: 'curto', label: 'Curto (até 1 dia)' },
  { value: 'medio', label: 'Médio (dias a semanas)' },
  { value: 'longo', label: 'Longo (semanas a meses)' },
  { value: 'muito_longo', label: 'Muito longo — B2B (meses)' },
]

const GENEROS = [
  { value: 'feminino', label: 'Feminino' },
  { value: 'masculino', label: 'Masculino' },
  { value: 'ambos', label: 'Ambos' },
]

const B2B_B2C = [
  { value: 'b2b', label: 'B2B — vendo para empresas' },
  { value: 'b2c', label: 'B2C — vendo para pessoas' },
  { value: 'ambos', label: 'Ambos' },
]

const CRIATIVOS = [
  { value: 'videos', label: 'Vídeos' },
  { value: 'imagens', label: 'Imagens/Fotos' },
  { value: 'texto', label: 'Texto/Copy' },
  { value: 'nenhum', label: 'Nenhum ainda' },
]

const CONSCIENCIA = [
  { value: 'desconhecido', label: 'Ninguém me conhece' },
  { value: 'pouco', label: 'Pouco conhecida' },
  { value: 'conhecido', label: 'Já sou conhecido' },
]

const PIXEL = [
  { value: 'sim', label: 'Sim, configurado' },
  { value: 'parcial', label: 'Parcialmente' },
  { value: 'nao', label: 'Não tenho' },
]

function FieldLabel({ children, required }) {
  return (
    <label className="form-field__label">
      {children}
      {required && <span className="form-field__required">*</span>}
    </label>
  )
}

export default function Bloco2({ data, onChange }) {
  return (
    <div className="form-block">
      <div className="form-block__header">
        <span className="form-block__icon" aria-hidden="true"><IconPeople size={22} color="white" /></span>
        <h3 className="form-block__title">Público e Campanha</h3>
      </div>

      {/* Campo 7 — Faixa Etária */}
      <div className="form-field">
        <FieldLabel>Faixa Etária do Público</FieldLabel>
        <select
          className="form-field__select"
          value={data.faixaEtaria}
          onChange={(e) => onChange('faixaEtaria', e.target.value)}
        >
          {FAIXAS_ETARIAS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {/* Campo 8 — Gênero */}
      <div className="form-field">
        <FieldLabel>Gênero do Público</FieldLabel>
        <PillGroup
          options={GENEROS}
          value={data.genero}
          onChange={(v) => onChange('genero', v)}
        />
      </div>

      {/* Campo 9 — Ciclo de Compra */}
      <div className="form-field">
        <FieldLabel><Term id="CicloCompra">Ciclo de Compra</Term></FieldLabel>
        <select
          className="form-field__select"
          value={data.cicloCompra}
          onChange={(e) => onChange('cicloCompra', e.target.value)}
        >
          {CICLOS_COMPRA.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {/* Campo 10 — B2B ou B2C */}
      <div className="form-field">
        <FieldLabel><Term id="B2BB2C">B2B ou B2C</Term></FieldLabel>
        <PillGroup
          options={B2B_B2C}
          value={data.b2bOuB2c}
          onChange={(v) => onChange('b2bOuB2c', v)}
        />
      </div>

      {/* Campo 11 — Criativos */}
      <div className="form-field">
        <FieldLabel>Criativos Disponíveis</FieldLabel>
        <PillGroup
          options={CRIATIVOS}
          value={data.criativos}
          onChange={(v) => onChange('criativos', v)}
          multi
          noneOption="nenhum"
        />
      </div>

      {/* Campo 12 — Consciência da Marca */}
      <div className="form-field">
        <FieldLabel>Nível de Consciência da Marca</FieldLabel>
        <PillGroup
          options={CONSCIENCIA}
          value={data.conscienciaMarca}
          onChange={(v) => onChange('conscienciaMarca', v)}
        />
      </div>

      {/* Campo 13 — Tem Site */}
      <div className="form-field">
        <FieldLabel>Tem Site ou Landing Page Funcionando?</FieldLabel>
        <div className="sim-nao">
          <button
            type="button"
            className={`sim-nao__btn sim-nao__btn--sim${data.temSite === true ? ' sim-nao__btn--active' : ''}`}
            onClick={() => onChange('temSite', true)}
          >
            Sim
          </button>
          <button
            type="button"
            className={`sim-nao__btn sim-nao__btn--nao${data.temSite === false ? ' sim-nao__btn--active' : ''}`}
            onClick={() => onChange('temSite', false)}
          >
            Não
          </button>
        </div>

        {data.temSite === false && (
          <div className="field-warning">
            <IconWarning size={16} color="#EA6D56" style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Sem site, algumas plataformas ficam limitadas. Considere criar uma página antes de anunciar.
          </div>
        )}
      </div>

      {/* Campo 14 — Tem Pixel */}
      <div className="form-field">
        <FieldLabel>Tem <Term id="Pixel">Pixel</Term> Instalado?</FieldLabel>
        <PillGroup
          options={PIXEL}
          value={data.temPixel}
          onChange={(v) => onChange('temPixel', v)}
        />
      </div>
    </div>
  )
}
