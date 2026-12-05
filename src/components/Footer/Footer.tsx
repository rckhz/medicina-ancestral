import { Link } from 'react-router-dom'
import Logo from '../Logo/Logo'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo />
          <p>Saberes das plantas medicinais e das preparações tradicionais, lidos com olhar científico.</p>
        </div>

        <nav aria-label="Rodapé">
          <h2>Explorar</h2>
          <ul>
            <li><Link to="/preparacoes?categoria=plantas-medicinais">Plantas medicinais</Link></li>
            <li><Link to="/preparacoes?categoria=infusoes">Chás e infusões</Link></li>
            <li><Link to="/condicoes">Condições de saúde</Link></li>
            <li><Link to="/categorias">Categorias</Link></li>
            <li><Link to="/sobre">Sobre o projeto e fontes</Link></li>
          </ul>
        </nav>
      </div>
      <div className="container site-footer__bottom">
        <p>Medicina Ancestral — projeto de educação em saúde.</p>
        <p>SAMU: 192</p>
      </div>
    </footer>
  )
}
