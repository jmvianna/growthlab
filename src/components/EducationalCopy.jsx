import { IconWarning } from './Icons'

export default function EducationalCopy() {
  return (
    <section className="educational paper-texture fade-up">
      <div className="educational__inner">
        <h2 className="educational__title">
          Por que a maioria dos negócios investe o{' '}
          <span style={{ color: 'var(--accent-1)' }}>valor errado</span>{' '}
          em tráfego pago
        </h2>

        <p>
          Existe um erro que aparece repetidamente nos negócios que chegam para consultoria:
          o valor investido em anúncios não tem relação alguma com os objetivos reais do negócio.
          O empresário escolhe um número — R$500, R$1.000, R$2.000 por mês — com base no que
          parece razoável. Não com base no que o negócio precisa para crescer de forma viável.
        </p>

        <p>
          O caminho correto começa pelo fim: quanto você pode pagar para conquistar um novo
          cliente e ainda ter lucro? Isso se chama <strong>CPA máximo sustentável</strong> —
          e é a variável que define tudo o que vem antes. Se o seu ticket médio é R$2.000 e
          sua margem é 40%, cada cliente gera R$800 de lucro. Se você aceitar investir até
          30% disso em aquisição, seu CPA máximo é R$240.
        </p>

        <p>
          O tráfego pago não tem resultado linear. Os primeiros 30 dias são de aprendizado
          — o algoritmo testa, o custo por lead é mais alto, o volume é menor. Quem avalia
          o retorno do primeiro mês como resultado definitivo vai errar feio na decisão de
          continuar ou não. Do segundo mês em diante, com o algoritmo calibrado e o pixel
          treinado, o custo de aquisição pode cair 30% a 50%.
        </p>

        <p>
          Nossa calculadora projeta exatamente essa evolução — com distribuição de canais,
          orçamento por canal e estimativa de retorno baseados em benchmarks reais de mais
          de 500 campanhas gerenciadas no Brasil entre 2023 e 2026, cruzados com dados do
          WordStream, Meta for Business e Google Ads.
        </p>

        <div className="educational__highlight">
          <IconWarning size={16} color="#EA6D56" style={{ verticalAlign: 'middle', marginRight: 6 }} />Honestidade primeiro: se o seu ticket e margem não suportam o custo de
          aquisição do seu segmento, a calculadora vai dizer claramente. Melhor saber
          antes de investir do que depois de perder dinheiro.
        </div>
      </div>
    </section>
  )
}
