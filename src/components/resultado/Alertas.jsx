import { IconWarning } from '../Icons'

export default function Alertas({ alertas }) {
  if (!alertas?.length) return null
  return (
    <div className="result-card alertas">
      <h3 className="result-card__title">
        <IconWarning size={18} color="#EA6D56" style={{ verticalAlign: 'middle', marginRight: 6 }} />
        Alertas
      </h3>
      <div className="alertas__list">
        {alertas.map((alerta, i) => (
          <div key={i} className="alerta-item">
            <span className="alerta-item__icon" aria-hidden="true">
              <IconWarning size={16} color="#EA6D56" />
            </span>
            <span>{alerta}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
