import { IconCheck, IconWarning, IconBlocked } from '../Icons'

const VIABILIDADE = {
  alta:  { label: 'Viabilidade Alta',  color: 'var(--accent-3)', bg: 'rgba(110,145,143,0.12)', Icon: IconCheck,   iconColor: '#1D9BC7' },
  media: { label: 'Viabilidade Média', color: '#e8a020',         bg: 'rgba(232,160,32,0.12)',  Icon: IconWarning, iconColor: '#e8a020' },
  baixa: { label: 'Viabilidade Baixa', color: 'var(--accent-5)', bg: 'rgba(238,118,160,0.12)', Icon: IconBlocked, iconColor: '#EA6D56' },
}

export default function Diagnostico({ diagnostico }) {
  if (!diagnostico) return null
  const { viabilidade, justificativa } = diagnostico
  const v = VIABILIDADE[viabilidade] || VIABILIDADE.media

  return (
    <div className="result-card diagnostico">
      <div
        className="diagnostico__badge"
        style={{ color: v.color, background: v.bg, borderColor: `${v.color}40` }}
      >
        <v.Icon size={16} color={v.iconColor} />
        <span>{v.label}</span>
      </div>
      <p className="diagnostico__text">{justificativa}</p>
    </div>
  )
}
