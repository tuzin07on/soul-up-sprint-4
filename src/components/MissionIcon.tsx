const paths: Record<string, string> = {
  reciclar: 'M9.5 5.5 12 3l2.5 2.5M12 3v5M4.8 11.2 4 14.8l3.4 1M4 14.8l4.3-2.5M19.2 11.2l.8 3.6-3.4 1M20 14.8l-4.3-2.5M8 20h8',
  bike: 'M6 18.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM18 18.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM6 15l3.5-6.5H15L18 15M9.5 8.5 12.5 15H6M8 6h3M15 8.5 14 5.5h2.5',
  agua: 'M12 3.5c3.6 4.3 6 7.4 6 10.5a6 6 0 0 1-12 0c0-3.1 2.4-6.200 6-10.5ZM9.500 14.500a2.700 2.700 0 0 0 2.500 2.500',
  arvore: 'M12 21v-8M12 16l3-2.500M7.500 14.500a4 4 0 0 1-1-7.700 5.600 5.600 0 0 1 11 0 4 4 0 0 1-1 7.700Z',
}

export function MissionIcon({ id }: { id: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[id] ?? paths.arvore} /></svg>
}
