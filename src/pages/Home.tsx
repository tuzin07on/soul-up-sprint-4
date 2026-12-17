import { Link } from 'react-router-dom'
import arthurPhoto from '../assets/members/arthur.jpg'
import guilhermePhoto from '../assets/members/guilherme.jpg'
import jefersonPhoto from '../assets/members/jeferson.jpg'
import josuePhoto from '../assets/members/josue.png'
import { AvatarFigure } from '../components/AvatarFigure'
import { HomeHero } from '../components/HomeHero'
import { avatarLevels } from '../data/avatar'
import type { AvatarItemId, AvatarSlot } from '../types/avatar'

// O que o avatar veste em cada nível da ilustração (do Semente ao Guardião da Terra).
const outfits: Partial<Record<AvatarSlot, AvatarItemId>>[] = [
  {},
  { pes: 'botas' },
  { pes: 'botas', rosto: 'oculos' },
  { pes: 'botas', rosto: 'oculos', costas: 'mochila' },
  { pes: 'botas', rosto: 'oculos', costas: 'capa', cabeca: 'chapeu' },
]

// Cada nível fica um degrau acima do anterior (em telas grandes).
const steps = ['lg:h-24', 'lg:h-36', 'lg:h-48', 'lg:h-60', 'lg:h-72']

const destinations = [
  ['/desafios', 'Participe de um desafio', 'Escolha uma ação sustentável, registre o que você fez e acompanhe a aprovação.'],
  ['/comunidade', 'Conte para a comunidade', 'Publique sua ação no mural e veja o que outras pessoas estão fazendo.'],
  ['/solucao', 'Monte seu avatar', 'Troque seus pontos por chapéu, óculos, capa, mochila e botas.'],
]

const members = [
  ['Arthur Cordão', arthurPhoto, 'object-top'],
  ['Guilherme Novaes', guilhermePhoto, 'object-top'],
  ['Jeferson Faria', jefersonPhoto, 'object-left-top'],
  ['Josué Menezes', josuePhoto, 'object-top'],
]

export function Home() {
  return <>
    <title>Soul Up — Conexões que transformam</title>
    <HomeHero />

    <section className="mx-auto max-w-6xl px-5 pt-20 md:pt-28" aria-labelledby="titulo-niveis">
      <div className="lg:absolute lg:max-w-md">
        <h2 id="titulo-niveis" className="font-display text-4xl font-extrabold leading-none tracking-tight text-noite md:text-5xl">De semente a guardião da Terra</h2>
        <p className="mt-4 text-lg leading-7 text-slate-700">São cinco níveis. Quanto mais você age, mais longe seu avatar chega.</p>
      </div>
      <ol className="mt-8 grid gap-3 lg:mt-0 lg:grid-cols-5 lg:items-end lg:gap-0">
        {avatarLevels.map((level, index) => <li key={level.level} className="flex items-center gap-5 lg:flex-col lg:items-stretch lg:gap-0">
          <div className="h-28 w-24 shrink-0 lg:-mb-2 lg:h-48 lg:w-full"><AvatarFigure aura={level.aura} level={level.level} mood={index === 0 ? 'neutro' : index === 4 ? 'radiante' : 'feliz'} equipped={outfits[index]} halo={false} /></div>
          <div className={`lg:bg-clay lg:px-4 lg:pt-4 ${steps[index]}`}><h3 className="font-display text-xl font-bold text-noite lg:text-white">{level.name}</h3><p className="font-display text-slate-600 lg:text-blue-50">{level.minPoints === 0 ? 'Ponto de partida' : `${level.minPoints.toLocaleString('pt-BR')} pontos`}</p></div>
        </li>)}
      </ol>
    </section>

    <section className="mt-16 bg-mint lg:mt-0" aria-labelledby="titulo-motivo">
      <div className="mx-auto grid max-w-6xl md:grid-cols-2 md:px-5">
        <div className="relative h-72 md:h-auto md:min-h-[480px]"><img src="/about-team.jpg" alt="Pessoas colaborando em uma mesa" width="1200" height="1799" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_60%]" /></div>
        <div className="self-center px-5 py-12 md:py-20 md:pl-14">
          <h2 id="titulo-motivo" className="font-display text-4xl font-extrabold leading-none tracking-tight text-noite md:text-5xl">Por que a Soul Up existe?</h2>
          <p className="mt-6 text-lg leading-8 text-ink">Muita gente quer viver de um jeito mais sustentável, mas não sabe por onde começar nem com quem. A Soul Up junta essas pessoas e mostra que cada atitude conta.</p>
          <Link to="/sobre" className="mt-8 inline-block rounded-xl bg-forest px-6 py-3.5 font-bold text-white transition-colors hover:bg-noite">Conheça o projeto</Link>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28" aria-labelledby="titulo-comece">
      <h2 id="titulo-comece" className="font-display text-4xl font-extrabold leading-none tracking-tight text-noite md:text-5xl">Por onde começar</h2>
      <ul className="mt-8 divide-y-2 divide-mint border-y-2 border-mint">
        {destinations.map(([to, title, text]) => <li key={to}><Link to={to} className="group grid gap-1 py-6 md:grid-cols-2 md:items-baseline md:gap-8"><span className="font-display text-2xl font-bold text-clay underline-offset-4 group-hover:underline md:text-3xl">{title}</span><span className="text-lg leading-7 text-slate-700">{text}</span></Link></li>)}
      </ul>
    </section>

    <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28" aria-labelledby="titulo-time">
      <div className="flex flex-wrap items-baseline justify-between gap-4"><h2 id="titulo-time" className="font-display text-4xl font-extrabold leading-none tracking-tight text-noite md:text-5xl">Quem faz a Soul Up</h2><Link to="/integrantes" className="font-bold text-clay underline underline-offset-4">Ver todos os integrantes</Link></div>
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">{members.map(([name, photo, position]) => <li key={name}><img src={photo} alt={`Foto de ${name}`} width="400" height="500" loading="lazy" className={`aspect-[4/5] w-full rounded-xl bg-mint object-cover ${position}`} /><h3 className="mt-3 font-display text-lg font-bold text-noite">{name}</h3></li>)}</ul>
      <p className="mt-14 text-lg text-slate-700">Ficou com dúvida? <Link to="/faq" className="font-bold text-clay underline underline-offset-4">Leia as perguntas frequentes</Link></p>
    </section>
  </>
}
