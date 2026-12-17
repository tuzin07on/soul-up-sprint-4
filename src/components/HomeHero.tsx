import { useState } from 'react'
import { Link } from 'react-router-dom'
import { avatarMissions } from '../data/avatar'
import { getProgress, useAvatar } from '../hooks/useAvatar'
import type { AvatarMission } from '../types/avatar'
import { AvatarFigure } from './AvatarFigure'
import { MissionIcon } from './MissionIcon'
import { WorldScene } from './WorldScene'

export function HomeHero() {
  const [avatar, setAvatar] = useAvatar()
  const [message, setMessage] = useState('')
  const progress = getProgress(avatar.totalEarned)
  // Mesma conta do texto ao lado: pontos ganhos sobre a meta do próximo nível.
  const percent = progress.next ? Math.round((avatar.totalEarned / progress.next.minPoints) * 100) : 100
  const started = avatar.totalEarned > 0

  function completeMission(mission: AvatarMission) {
    const after = getProgress(avatar.totalEarned + mission.points)
    setAvatar(current => ({ ...current, points: current.points + mission.points, totalEarned: current.totalEarned + mission.points }))
    setMessage(after.level > progress.level
      ? `Você chegou ao nível ${after.name}!`
      : `Você ganhou ${mission.points} Ecoa Points.`)
  }

  return <section aria-labelledby="titulo-inicio">
    <div className="relative isolate overflow-hidden bg-mint">
      <div className="absolute inset-0 -z-10"><WorldScene points={avatar.totalEarned} /></div>
      <div className="mx-auto grid max-w-6xl px-5 md:min-h-[580px] md:grid-cols-[1.15fr_1fr]">
        <div className="pt-12 md:pt-14">
          <h1 id="titulo-inicio" className="font-display text-[2.75rem] font-extrabold leading-[0.98] tracking-tight text-noite sm:text-6xl md:text-5xl lg:text-7xl">Cuide do planeta e veja seu mundo crescer.</h1>
          <p className="mt-5 max-w-md text-lg leading-7 text-ink md:max-w-xs lg:max-w-md">Na Soul Up, cada atitude sustentável vira pontos para o seu avatar e inspira quem está por perto.</p>
        </div>
        <div className="flex items-end justify-center md:justify-end md:pr-8">
          <div className="-mb-2 h-72 w-60 md:h-[400px] md:w-[340px]">
            <AvatarFigure aura="#ffffff" level={progress.level} mood={started ? 'feliz' : 'neutro'} equipped={avatar.equipped} halo={false} />
          </div>
        </div>
      </div>
    </div>

    <div className="fundo-escuro bg-noite text-white">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Escolha uma missão e faça o mundo reagir</h2>
            <p role="status" className="mt-1 min-h-6 text-blue-100">{message || (started ? 'Seu progresso continua de onde parou.' : 'É uma simulação: toque quantas vezes quiser.')}</p>
          </div>
          <div className="md:w-72">
            <div className="flex items-baseline justify-between gap-3 text-sm"><span className="font-bold">Nível {progress.level}, {progress.name}</span><span className="font-display text-blue-100">{progress.next ? `${avatar.totalEarned} de ${progress.next.minPoints}` : `${avatar.totalEarned} pontos`}</span></div>
            <div role="progressbar" aria-label="Progresso até o próximo nível" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} className="mt-2 h-3 overflow-hidden rounded-full bg-white/20"><div className="h-full origin-left rounded-full bg-moeda transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scaleX(${percent / 100})` }} /></div>
          </div>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {avatarMissions.map(mission => <li key={mission.id}><button type="button" onClick={() => completeMission(mission)} className="flex h-full min-h-16 w-full items-center gap-3 rounded-xl bg-white px-4 py-3 text-left text-ink transition-colors hover:bg-mint active:bg-blue-200">
            <span className="text-clay"><MissionIcon id={mission.id} /></span>
            <span className="min-w-0 flex-1 font-semibold leading-5">{mission.title}</span>
            <span className="rounded-full bg-moeda px-2.5 py-0.5 font-display font-bold"><span aria-hidden="true">+{mission.points}</span><span className="sr-only">vale {mission.points} pontos</span></span>
          </button></li>)}
        </ul>
        <p className="mt-5 text-blue-100">Já tem pontos? <Link to="/solucao" className="font-bold text-white underline underline-offset-4">Vista seu avatar na loja</Link></p>
      </div>
    </div>
  </section>
}
