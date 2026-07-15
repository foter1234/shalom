export default function Hero() {
  return (
    <section className="hero">
      <p className="hero__eyebrow">Consultoria Contábil — desde 2011</p>
      <h1 className="hero__title">
        Imposto justo,
        <br />
        <span className="hero__title-outline">empresa leve</span>
        <span className="hero__title-dot">.</span>
      </h1>
      <div className="hero__row">
        <p className="hero__desc">
          Contabilidade completa para MEI e PMEs — sem burocracia, sem
          juridiquês, sem multa por atraso.
        </p>
        <div className="hero__stats">
          <div>
            <div className="hero__stat-num">+300</div>
            <div className="hero__stat-label">empresas</div>
          </div>
          <div>
            <div className="hero__stat-num">98%</div>
            <div className="hero__stat-label">retenção</div>
          </div>
        </div>
        <a className="hero__cta" href="#contato">
          Diagnóstico gratuito <span className="hero__cta-arrow">→</span>
        </a>
      </div>
    </section>
  );
}
