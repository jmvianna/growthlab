# GrowthLab

Calculadora de tráfego pago que analisa o perfil de um negócio e gera um plano de mídia paga personalizado, com base em benchmarks reais do mercado brasileiro.

## Linguagem

**Empreendedor Digital**:
O usuário do GrowthLab — quem preenche a Simulação e recebe o Plano de Mídia. Pode ser dono de negócio físico ou digital, mas sem conhecimento técnico de marketing.
_Evitar_: anunciante, usuário, empreendedor (sem "digital")

**Simulação**:
O conjunto de inputs preenchidos pelo Empreendedor Digital no formulário. É o artefato salvo no histórico e que pode ser recarregado. Uma Simulação produz exatamente um Plano de Mídia quando submetida.
_Evitar_: sessão, cálculo, formulário

**CPA** (Custo por Ação):
O custo de uma ação específica via tráfego pago — clique, lead ou venda. É a métrica central do GrowthLab. `cpaMaximo` é o teto calculado como `ticket × margem × 0.30`.
_Evitar_: CAC (quando se fala de tráfego pago)

**CAC** (Custo de Aquisição de Cliente):
Métrica macro de negócio que soma todos os investimentos para adquirir um cliente — tráfego pago, time comercial, eventos, conteúdo etc. Está fora do escopo do GrowthLab; aparece apenas no modo avançado como dado de contexto fornecido pelo Anunciante.
_Evitar_: CPA (quando se quer dizer o custo total de aquisição entre todos os canais)

**Pixel**:
Código invisível (ou imagem 1×1px) instalado no site do Empreendedor Digital que monitora o comportamento dos visitantes — cliques, produtos visualizados, compras. É o pré-requisito técnico para Remarketing eficiente.
_Evitar_: código de rastreamento, tag

**Remarketing**:
Estratégia de exibir anúncios personalizados para pessoas que já interagiram com a marca (via Pixel ou outros dados), incentivando-as a concluir uma ação. Requer uma Base de Remarketing acumulada.
_Evitar_: retargeting

**Base de Remarketing**:
O conjunto de pessoas rastreadas pelo Pixel (ou via lista de contatos) disponível para campanhas de Remarketing. Quanto maior a base, mais eficiente a estratégia.
_Evitar_: audiência, lista

**Mix de Mídia**:
A distribuição percentual do Orçamento entre os Canais recomendados. É um subcomponente do Plano de Mídia — representa o "quanto em cada Canal", não o plano completo.
_Evitar_: distribuição de canais, alocação de verba

**Funil de Conversão**:
As quatro etapas de conversão do tráfego pago: Alcance → Cliques → Leads → Vendas. Representa o caminho do usuário até a compra.
_Evitar_: funil (sem qualificador, termo ambíguo)

**Fase do Funil**:
A divisão estratégica de uma campanha em Topo (atrair novos públicos), Meio (engajar interessados) e Fundo (converter em Venda). Determina quais Canais e abordagens usar.
_Evitar_: etapa do funil, nível do funil

**Projeção de Aprendizado**:
Projeção detalhada dos primeiros 3 meses de campanha, dividida em fases: Aprendizado (mês 1), Otimização (mês 2) e Escala (mês 3). Parte do Plano de Mídia.
_Evitar_: projeção de 3 meses, projeção mensal

**Projeção de Performance**:
Curva de performance estimada para os 12 meses seguintes, exibida como gráfico de linha no hero. Atualiza com dados reais após a Simulação ser submetida.
_Evitar_: projeção anual, gráfico de linha

**Cenário**:
Uma das três projeções do Plano de Mídia que variam tanto o Orçamento quanto as premissas de performance. Os três Cenários são: **Conservador**, **Moderado** e **Ousado**.
_Evitar_: Realista, Otimista (nomes do spec original — substituídos)

**Diagnóstico**:
Avaliação de viabilidade (`alta`, `media` ou `baixa`) gerada pela IA no início do Plano de Mídia. É um alerta honesto — mesmo com viabilidade `baixa`, o Plano de Mídia completo ainda é gerado.
_Evitar_: análise, avaliação

**Segmento**:
O nicho de mercado do negócio do Empreendedor Digital (ex: Educação, Moda, Saúde). Eixo independente do Tipo de Negócio. Usado para selecionar Benchmarks relevantes.
_Evitar_: nicho, categoria, mercado

**Tipo de Negócio**:
A natureza operacional do negócio (ex: produto digital, serviço local, SaaS, e-commerce). Eixo independente do Segmento — um mesmo Segmento pode ter múltiplos Tipos de Negócio.
_Evitar_: modelo de negócio, formato

**LTV** (Lifetime Value):
O valor total estimado que um Cliente gera ao longo de todo o relacionamento com o negócio. Informado opcionalmente no modo avançado — serve de contexto adicional para a IA, mas não substitui a fórmula padrão do CPA máximo.
_Evitar_: valor vitalício, valor do cliente

**Orçamento**:
O valor mensal que o Empreendedor Digital quer investir em tráfego pago. Sempre mensal — não por campanha, não anual. É o input central para cálculo do Mix de Mídia.
_Evitar_: verba, investimento, budget

**Ticket Médio**:
O valor médio pago por um Cliente em uma Venda. Base para cálculo do CPA máximo sustentável.
_Evitar_: valor do produto, preço

**Margem de Lucro**:
O percentual de lucro sobre o Ticket Médio, após custos. Junto com o Ticket Médio, define o CPA máximo que o negócio consegue sustentar.
_Evitar_: margem bruta, margem líquida (sem especificar qual)

**Benchmark**:
Dado de referência de mercado por Segmento (CPM médio, CPC médio, taxa de conversão) que o sistema usa internamente para calibrar projeções. Não é informado pelo Empreendedor Digital — é conhecimento embutido na IA.
_Evitar_: referência, média de mercado

**Canal**:
Um dos meios de veiculação de anúncios pagos suportados pelo GrowthLab: Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads e YouTube Ads. O Plano de Mídia distribui o Orçamento entre Canais.
_Evitar_: plataforma, veículo, mídia (quando se refere ao canal específico)

**Lead**:
Pessoa que demonstrou interesse e realizou uma ação rastreável (preencheu formulário, clicou, enviou mensagem) mas ainda não comprou. Etapa do funil anterior à Venda.
_Evitar_: contato, prospect

**Venda**:
A transação concluída — o momento em que o Lead se converte em pagamento. Etapa final do funil de tráfego pago.
_Evitar_: conversão (termo ambíguo; pode ser qualquer ação do funil)

**Cliente**:
A pessoa que realizou ao menos uma Venda. Distinto de Lead (não comprou) e de Venda (que é o evento). Relevante para cálculo de LTV em negócios recorrentes.
_Evitar_: usuário, consumidor

**Plano de Mídia**:
O output gerado pela IA a partir de uma Simulação. Contém o Mix de Mídia, os KPIs projetados, os Cenários e os próximos passos.
_Evitar_: resultado, recomendação, relatório
