const SERVICES = [
  { num: '01', title: 'Abertura', desc: 'CNPJ pronto para faturar em poucos dias.' },
  { num: '02', title: 'Mensalidade', desc: 'Impostos e obrigações sempre no prazo.' },
  { num: '03', title: 'Folha', desc: 'Do pró-labore ao eSocial, sem atraso.' },
  { num: '04', title: 'Tributário', desc: 'O regime certo para pagar menos, legalmente.' },
];

export default function Services() {
  return (
    <section className="services" id="servicos" aria-label="Serviços">
      {SERVICES.map((s) => (
        <article className="service" key={s.num}>
          <div className="service__num">{s.num}</div>
          <h3 className="service__title">{s.title}</h3>
          <p className="service__desc">{s.desc}</p>
        </article>
      ))}
    </section>
  );
}
