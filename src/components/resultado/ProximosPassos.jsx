import { IconCheck } from '../Icons'

export default function ProximosPassos({ passos }) {
  if (!passos?.length) return null
  return (
    <div className="result-card proximos-passos">
      <h3 className="result-card__title">
        <IconCheck size={18} color="#1D9BC7" style={{ verticalAlign: 'middle', marginRight: 6 }} />
        Próximos Passos
      </h3>
      <ol className="proximos-passos__list">
        {passos.map((passo, i) => (
          <li key={i} className="proximos-passos__item">
            <span className="proximos-passos__num" aria-hidden="true">{i + 1}</span>
            <span>{passo}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
