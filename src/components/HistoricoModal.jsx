import { useEffect, useRef } from 'react'
import { loadHistory } from '../services/history'
import { formatBRL } from '../utils/calculos'
import { IconClock } from './Icons'

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
  } catch {
    return iso
  }
}

export default function HistoricoModal({ onClose, onReload }) {
  const closeRef = useRef(null)
  const history = loadHistory()

  useEffect(() => {
    closeRef.current?.focus()

    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="historico-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="historico-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="historico-modal__header">
          <h2 className="historico-modal__title" id="historico-title">
            <IconClock size={20} color="#1D9BC7" style={{ verticalAlign: 'middle', marginRight: 8 }} />
            Histórico de Simulações
          </h2>
          <button
            ref={closeRef}
            className="historico-modal__close"
            aria-label="Fechar histórico"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="historico-modal__body">
          {history.length === 0 ? (
            <div className="historico-modal__empty">
              <p>Nenhuma simulação salva ainda.</p>
              <p>Preencha o formulário e clique em <strong>"Gerar minha recomendação"</strong> para salvar automaticamente.</p>
            </div>
          ) : (
            <ul className="historico-modal__list">
              {history.map((entry) => (
                <li key={entry.id} className="historico-entry">
                  <div className="historico-entry__meta">
                    <span className="historico-entry__date">{formatDate(entry.timestamp)}</span>
                    <span className="historico-entry__segment">{entry.summary.segmentoLabel}</span>
                  </div>
                  <div className="historico-entry__details">
                    <span className="historico-entry__orcamento mono">
                      {formatBRL(entry.summary.orcamento)}/mês
                    </span>
                    <span
                      className="historico-entry__canal"
                      style={{ borderColor: entry.summary.canalCor }}
                    >
                      {entry.summary.canalPrincipal}
                    </span>
                  </div>
                  <button
                    className="historico-entry__reload"
                    onClick={() => onReload(entry)}
                  >
                    ↩ Recarregar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
