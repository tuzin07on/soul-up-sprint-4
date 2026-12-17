import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  ['/', 'Início'], ['/sobre', 'Sobre'], ['/solucao', 'Solução'],
  ['/desafios', 'Desafios'], ['/comunidade', 'Comunidade'],
  ['/faq', 'FAQ'], ['/integrantes', 'Integrantes'], ['/contato', 'Contato'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return <header className="sticky top-0 z-30 bg-white">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
      <Link to="/" onClick={closeMenu} className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight text-noite" aria-label="Soul Up — página inicial"><svg viewBox="0 0 36 36" aria-hidden="true" className="h-9 w-9"><circle cx="18" cy="18" r="18" fill="#1558d6" /><path d="M18 29V16M18 20C10 20 8 14 8.500 9.500 14 9.500 18 13 18 20ZM18 17c0-5 3-8 9-8.500 .5 5-2.500 9-9 8.500Z" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinejoin="round" /></svg>Soul Up</Link>
      <button type="button" onClick={() => setOpen(current => !current)} className="rounded-full border border-forest/30 min-h-11 px-5 py-2 font-semibold text-forest lg:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="main-navigation">{open ? 'Fechar' : 'Menu'}</button>
      <nav id="main-navigation" aria-label="Navegação principal" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 pt-4 font-medium lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:pt-0`}>
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={closeMenu} className={({ isActive }) => `rounded-full px-3 py-2 transition ${isActive ? 'bg-mint font-bold text-noite' : 'text-slate-700 hover:bg-sand hover:text-forest'}`}>{label}</NavLink>)}
      </nav>
    </div>
  </header>
}
