export const TOOLTIPS = {
  CPA:              'Custo por Ação: quanto você paga por cada clique, lead ou venda gerada pelo anúncio.',
  CAC:              'Custo de Aquisição de Cliente: quanto custa no total conquistar um novo cliente, somando todos os canais de marketing e vendas.',
  LTV:              'Lifetime Value: o valor total que um cliente gera para o seu negócio ao longo de todo o relacionamento.',
  Pixel:            'Código invisível instalado no seu site que registra o comportamento dos visitantes. Essencial para campanhas de remarketing.',
  Remarketing:      'Mostrar anúncios para pessoas que já visitaram seu site ou interagiram com sua marca, incentivando-as a comprar.',
  BaseRemarketing:  'O conjunto de pessoas que o Pixel já rastreou e que estão disponíveis para receber seus anúncios.',
  FunilConversao:   'O caminho do desconhecido até a compra: Alcance → Cliques → Leads → Vendas.',
  FaseFunil:        'Topo: atrair novos públicos. Meio: engajar quem já te conhece. Fundo: converter em venda.',
  CicloCompra:      'Quanto tempo seu cliente leva para decidir comprar após conhecer seu produto.',
  B2BB2C:           'B2B = você vende para empresas. B2C = você vende direto para o consumidor final.',
  CPM:              'Custo por Mil Impressões: quanto custa exibir seu anúncio 1.000 vezes.',
  CPC:              'Custo por Clique: quanto você paga cada vez que alguém clica no seu anúncio.',
  ROI:              'Retorno sobre Investimento: quanto você lucra para cada R$1 investido em anúncios.',
}

export function Term({ id, children, dir }) {
  const text = TOOLTIPS[id]
  if (!text) return <>{children}</>
  return (
    <span className="term-wrap">
      {children}
      <span
        className={`info-icon${dir === 'left' ? ' info-icon--left' : ''}`}
        tabIndex={0}
        aria-label={text}
      >
        i
        <span className="tooltip-box" aria-hidden="true">{text}</span>
      </span>
    </span>
  )
}
