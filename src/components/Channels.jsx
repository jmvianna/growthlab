import { IconSearch, IconMeta, IconMusic, IconBriefcase, IconPlay } from './Icons'

const C1 = '#1D9BC7'
const C2 = '#EA6D56'

const CHANNELS = [
  { slug: 'google',   Icon: IconSearch,    color: C1, name: 'Google Ads',   desc: 'Intenção de compra. Buscas ativas. Fundo de funil.',    tag: 'Alta Intenção',     tagColor: C1 },
  { slug: 'meta',     Icon: IconMeta,      color: C2, name: 'Meta Ads',     desc: 'Descoberta, branding, e-commerce, remarketing.',        tag: 'Descoberta',        tagColor: C2 },
  { slug: 'tiktok',   Icon: IconMusic,     color: C1, name: 'TikTok Ads',   desc: 'Público jovem, vídeo curto, viralização.',              tag: 'Jovem / Visual',    tagColor: C1 },
  { slug: 'linkedin', Icon: IconBriefcase, color: C2, name: 'LinkedIn Ads', desc: 'B2B, público profissional, ticket alto.',               tag: 'B2B',               tagColor: C2 },
  { slug: 'youtube',  Icon: IconPlay,      color: C1, name: 'YouTube Ads',  desc: 'Awareness, educação, demonstração de produto.',        tag: 'Vídeo / Awareness', tagColor: C1 },
]

export default function Channels() {
  return (
    <section id="canais" className="channels fade-up">
      <div className="channels__inner">
        <h2 className="channels__title">Canais e quando indicar</h2>
        <div className="channels__grid fade-up--stagger">
          {CHANNELS.map(({ slug, Icon, color, name, desc, tag, tagColor }) => (
            <article key={slug} className={`channels__card channels__card--${slug}`}>
              <div className="channels__card-icon" aria-hidden="true">
                <Icon size={28} color={color} />
              </div>
              <h3 className="channels__card-name">{name}</h3>
              <p className="channels__card-desc">{desc}</p>
              <span
                className="channels__card-tag"
                style={{
                  background: `${tagColor}18`,
                  color: tagColor,
                  border: `1px solid ${tagColor}40`,
                }}
              >
                {tag}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
