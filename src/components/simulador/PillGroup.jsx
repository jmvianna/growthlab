export default function PillGroup({ options, value, onChange, multi = false, cols = null, noneOption = null }) {
  function handleClick(optVal) {
    if (multi) {
      const isNone = optVal === noneOption
      let next
      if (isNone) {
        next = Array.isArray(value) && value.includes(optVal) ? [] : [optVal]
      } else {
        const withoutNone = noneOption ? (Array.isArray(value) ? value.filter(v => v !== noneOption) : []) : (Array.isArray(value) ? [...value] : [])
        next = withoutNone.includes(optVal)
          ? withoutNone.filter(v => v !== optVal)
          : [...withoutNone, optVal]
      }
      onChange(next)
    } else {
      onChange(value === optVal ? '' : optVal)
    }
  }

  const isActive = (optVal) =>
    multi ? (Array.isArray(value) && value.includes(optVal)) : value === optVal

  return (
    <div
      className={`pill-group${cols === 3 ? ' pill-group--3col' : ''}`}
      role={multi ? 'group' : 'radiogroup'}
    >
      {options.map(({ value: optVal, label }) => (
        <button
          key={optVal}
          type="button"
          className={`pill${isActive(optVal) ? ' pill--active' : ''}`}
          role={multi ? undefined : 'radio'}
          aria-checked={multi ? undefined : isActive(optVal)}
          aria-pressed={multi ? isActive(optVal) : undefined}
          onClick={() => handleClick(optVal)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
