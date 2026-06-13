const C1 = '#1D9BC7'
const C2 = '#EA6D56'

const icon = (path, opts = {}) => ({ color = C1, size = 24, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
    {typeof path === 'function' ? path(color, opts) : path}
  </svg>
)

export function IconBuilding({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="19" rx="2" stroke={color} strokeWidth="1.8"/>
      <rect x="7" y="7" width="3" height="3" rx="0.5" fill={color}/>
      <rect x="14" y="7" width="3" height="3" rx="0.5" fill={color}/>
      <rect x="7" y="13" width="3" height="3" rx="0.5" fill={color}/>
      <rect x="14" y="13" width="3" height="3" rx="0.5" fill={color}/>
      <rect x="9.5" y="17" width="5" height="5" rx="1" fill={color} opacity="0.5"/>
    </svg>
  )
}

export function IconPeople({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="7" r="3.5" stroke={color} strokeWidth="1.8"/>
      <path d="M2 20c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="17" cy="8" r="2.5" stroke={color} strokeWidth="1.5" opacity="0.6"/>
      <path d="M20 20c0-2.761-1.79-5.1-4.271-5.857" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
    </svg>
  )
}

export function IconMoney({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="6" width="20" height="13" rx="2" stroke={color} strokeWidth="1.8"/>
      <circle cx="12" cy="12.5" r="3" stroke={color} strokeWidth="1.8"/>
      <line x1="2" y1="10" x2="22" y2="10" stroke={color} strokeWidth="1.5" opacity="0.4"/>
      <line x1="2" y1="15" x2="22" y2="15" stroke={color} strokeWidth="1.5" opacity="0.4"/>
    </svg>
  )
}

export function IconGear({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" stroke={color} strokeWidth="1.8"/>
      <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

export function IconTarget({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <circle cx="12" cy="12" r="5" stroke={color} strokeWidth="1.8" opacity="0.6"/>
      <circle cx="12" cy="12" r="2" fill={color}/>
    </svg>
  )
}

export function IconRobot({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="9" width="16" height="11" rx="2" stroke={color} strokeWidth="1.8"/>
      <circle cx="9" cy="14" r="1.5" fill={color}/>
      <circle cx="15" cy="14" r="1.5" fill={color}/>
      <path d="M9 18h6" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 9V5" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="12" cy="4" r="1.5" fill={color}/>
      <path d="M4 13H2M22 13h-2" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

export function IconRocket({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2C12 2 7 6 7 13l5 2 5-2c0-7-5-11-5-11Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M7 13c-2 0-4 1.5-4 4l4-1" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 13c2 0 4 1.5 4 4l-4-1" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="11" r="1.5" fill={color}/>
      <path d="M10 19l2 3 2-3" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconSearch({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="2"/>
      <path d="M16.5 16.5 L21 21" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

export function IconMeta({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 8c0-2 1.5-4 4-4 2 0 3 1 5 4 2-3 3-4 5-4 2.5 0 4 2 4 4 0 3-2 6-5 9l-4 3-4-3C5 14 3 11 3 8Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconMusic({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18V6l12-3v12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="6" cy="18" r="3" stroke={color} strokeWidth="1.8"/>
      <circle cx="18" cy="15" r="3" stroke={color} strokeWidth="1.8"/>
    </svg>
  )
}

export function IconBriefcase({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="8" width="20" height="13" rx="2" stroke={color} strokeWidth="1.8"/>
      <path d="M8 8V6a4 4 0 0 1 8 0v2" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="2" y1="14" x2="22" y2="14" stroke={color} strokeWidth="1.5" opacity="0.5"/>
    </svg>
  )
}

export function IconPlay({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <path d="M10 8.5l6 3.5-6 3.5V8.5Z" fill={color}/>
    </svg>
  )
}

export function IconSeedling({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 22V12" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M12 12C12 12 8 10 6 6c4 0 7 2 6 6Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill={color} fillOpacity="0.2"/>
      <path d="M12 16C12 16 16 14 18 10c-4 0-7 2-6 6Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill={color} fillOpacity="0.2"/>
    </svg>
  )
}

export function IconBolt({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill={color} fillOpacity="0.15"/>
    </svg>
  )
}

export function IconShield({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2L4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5l-8-3Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill={color} fillOpacity="0.12"/>
      <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconCheck({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.1"/>
      <path d="M8 12l3 3 5-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconWarning({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3L2 20h20L12 3Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill={color} fillOpacity="0.1"/>
      <line x1="12" y1="10" x2="12" y2="15" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="18" r="1" fill={color}/>
    </svg>
  )
}

export function IconBlocked({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.1"/>
      <line x1="6" y1="18" x2="18" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

export function IconCalendar({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke={color} strokeWidth="1.8"/>
      <line x1="3" y1="10" x2="21" y2="10" stroke={color} strokeWidth="1.5"/>
      <line x1="8" y1="3" x2="8" y2="7" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="16" y1="3" x2="16" y2="7" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <rect x="7" y="14" width="3" height="3" rx="0.5" fill={color} opacity="0.6"/>
      <rect x="14" y="14" width="3" height="3" rx="0.5" fill={color} opacity="0.6"/>
    </svg>
  )
}

export function IconBarChart({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="12" width="4" height="8" rx="1" fill={color} opacity="0.5"/>
      <rect x="10" y="7" width="4" height="13" rx="1" fill={color} opacity="0.75"/>
      <rect x="17" y="3" width="4" height="17" rx="1" fill={color}/>
    </svg>
  )
}

export function IconTrendUp({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polyline points="3,17 9,11 13,15 21,7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="16,7 21,7 21,12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconClipboard({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="4" width="14" height="17" rx="2" stroke={color} strokeWidth="1.8"/>
      <path d="M9 4a3 3 0 0 1 6 0" stroke={color} strokeWidth="1.8"/>
      <line x1="9" y1="10" x2="15" y2="10" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
      <line x1="9" y1="14" x2="15" y2="14" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
      <line x1="9" y1="18" x2="12" y2="18" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
    </svg>
  )
}

export function IconCamera({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <circle cx="12" cy="13" r="4" stroke={color} strokeWidth="1.8"/>
    </svg>
  )
}

export function IconEmail({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="2" stroke={color} strokeWidth="1.8"/>
      <polyline points="2,5 12,13 22,5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconSparkle({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill={color} fillOpacity="0.15"/>
      <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" fill={color} opacity="0.7"/>
    </svg>
  )
}

export function IconClock({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <polyline points="12,7 12,12 16,14" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconDownArrow({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3v14M5 11l7 7 7-7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconCart({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <line x1="3" y1="6" x2="21" y2="6" stroke={color} strokeWidth="1.5"/>
      <path d="M16 10a4 4 0 0 1-8 0" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

export function IconFire({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2c-2 4-4 6-4 10a4 4 0 0 0 8 0c0-2-1-3-1-5 0 0-1 2-3 2C11 7 13 4 12 2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill={color} fillOpacity="0.15"/>
      <path d="M12 16a2 2 0 0 1-2-2c0-1.5 2-3 2-3s2 1.5 2 3a2 2 0 0 1-2 2Z" fill={color} opacity="0.5"/>
    </svg>
  )
}

export function IconBulb({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18h6M10 21h4" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M12 2a7 7 0 0 1 5 11.9V15H7v-1.1A7 7 0 0 1 12 2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill={color} fillOpacity="0.12"/>
    </svg>
  )
}

export function IconPhone({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="2" width="12" height="20" rx="3" stroke={color} strokeWidth="1.8"/>
      <circle cx="12" cy="18" r="1" fill={color}/>
      <line x1="9" y1="5" x2="15" y2="5" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
    </svg>
  )
}

export function IconRefresh({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12a8 8 0 0 1 14.9-4H15" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20 12a8 8 0 0 1-14.9 4H9" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconArrowUp({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.08"/>
      <path d="M12 8v8M8 12l4-4 4 4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconVideo({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="6" width="13" height="12" rx="2" stroke={color} strokeWidth="1.8"/>
      <path d="M15 10l7-3v10l-7-3V10Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconImage({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke={color} strokeWidth="1.8"/>
      <circle cx="8.5" cy="8.5" r="2" stroke={color} strokeWidth="1.5"/>
      <path d="M3 16l5-5 4 4 3-3 6 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconPen({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20h9" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconX({ size = 24, color = C2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.08"/>
      <line x1="8" y1="8" x2="16" y2="16" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="16" y1="8" x2="8" y2="16" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

export function IconWrench({ size = 24, color = C1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77Z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function IconMoon({ size = 24, color = C1, phase = 'new' }) {
  if (phase === 'new') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.08"/>
      </svg>
    )
  }
  if (phase === 'half') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.08"/>
        <path d="M12 3a9 9 0 0 1 0 18V3Z" fill={color} opacity="0.6"/>
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill={color} stroke={color} strokeWidth="1.8"/>
    </svg>
  )
}
