import logo from '../../img/shalom-logo.png';

export default function Header() {
  return (
    <header className="header">
      <img src={logo} alt="Shalom Consultoria Contábil" className="header__logo" />
      <nav className="header__nav">
        <a href="#servicos">Serviços</a>
        <a href="#planos">Planos</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="header__cta" href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
        WhatsApp
      </a>
    </header>
  );
}
