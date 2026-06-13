const NAV_LINKS = [
  { label: 'Início',        href: '#inicio' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Simulador',     href: '#simulador' },
  { label: 'Resultado',     href: '#resultado' },
  { label: 'Canais',        href: '#canais' },
  { label: 'Parâmetros',    href: '#parametros' },
]

function handleNav(e, href) {
  e.preventDefault()
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__grid">
          <div>
            <div className="footer__logo">
              <img src="/logo.png" alt="GrowthLab" className="footer__logo-icon" />
              <span className="footer__logo-name">GrowthLab</span>
            </div>
            <p className="footer__tagline">Dados. Estratégia. Resultado.</p>
          </div>

          <div>
            <p className="footer__col-title">Navegação</p>
            <nav className="footer__links">
              {NAV_LINKS.map(({ label, href }) => (
                <a key={label} href={href} className="footer__link" onClick={(e) => handleNav(e, href)}>{label}</a>
              ))}
            </nav>
          </div>

          <div>
            <p className="footer__col-title">O Laboratório para Crescimento de Empreendimentos Criativos</p>
            <p className="footer__about">
              O GrowthLab nasceu como projeto de Ciência de Dados de alunos da FGV Comunicação que buscavam curar as dores de empreendimentos estagnados. A calculadora de tráfego pago permite que o empreendedor decida onde, quanto e de que maneira investir para, por fim, escalar seu negócio.
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__copyright">
            © 2024 GrowthLab · Todos os direitos reservados.
          </span>
        </div>
      </div>
    </footer>
  )
}
