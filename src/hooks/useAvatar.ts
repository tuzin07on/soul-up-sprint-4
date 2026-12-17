import { useEffect, useState } from 'react'
import { avatarLevels } from '../data/avatar'
import type { AvatarProgress, AvatarState } from '../types/avatar'

const STORAGE_KEY = 'soulup.avatar.state.v1'
export const initialAvatar: AvatarState = { name: 'Meu Avatar', points: 0, totalEarned: 0, owned: [], equipped: {} }

const isValidPoints = (value: unknown) => typeof value === 'number' && Number.isFinite(value) && value >= 0

function isAvatarState(value: unknown): value is AvatarState {
  if (typeof value !== 'object' || value === null) return false
  const state = value as Partial<AvatarState>
  return typeof state.name === 'string'
    && isValidPoints(state.points)
    && isValidPoints(state.totalEarned)
    && Array.isArray(state.owned)
    && typeof state.equipped === 'object' && state.equipped !== null
}

/** Recupera o progresso salvo; dados ausentes ou inválidos reiniciam a simulação. */
function loadAvatar(): AvatarState {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    return isAvatarState(saved) ? saved : initialAvatar
  } catch {
    return initialAvatar
  }
}

function saveAvatar(avatar: AvatarState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(avatar))
  } catch {
    // Sem acesso ao armazenamento, a simulação continua funcionando apenas nesta visita.
  }
}

/** Descobre o nível pelo total de pontos ganhos (comprar itens não faz o avatar regredir). */
export function getProgress(totalEarned: number): AvatarProgress {
  const index = avatarLevels.findLastIndex(level => totalEarned >= level.minPoints)
  const current = avatarLevels[index]
  const next = avatarLevels[index + 1] ?? null
  const percent = next ? Math.round(((totalEarned - current.minPoints) / (next.minPoints - current.minPoints)) * 100) : 100
  return { ...current, next, percent }
}

/** Estado do avatar salvo no navegador: a página inicial e o simulador mostram o mesmo progresso. */
export function useAvatar() {
  const [avatar, setAvatar] = useState<AvatarState>(loadAvatar)
  useEffect(() => { saveAvatar(avatar) }, [avatar])
  return [avatar, setAvatar] as const
}
