import { useState } from 'react'
import Icon from '../Icon/Icon'

type Theme = 'light' | 'dark'

function current(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

/** Botão flutuante que alterna entre o tema escuro e o claro (escolha salva no navegador). */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(current)

  function toggle() {
    const next: Theme = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try {
      if (next === 'light') localStorage.setItem('tema', 'claro')
      else localStorage.removeItem('tema')
    } catch {
      // sem armazenamento disponível: a escolha vale só nesta visita
    }
    setTheme(next)
  }

  const toLight = theme === 'dark'
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={toLight ? 'Ativar tema claro' : 'Ativar tema escuro'}
      title={toLight ? 'Tema claro' : 'Tema escuro'}
    >
      <Icon name={toLight ? 'sun' : 'moon'} />
    </button>
  )
}
