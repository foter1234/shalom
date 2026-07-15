const ITEMS = [
  'Abertura de empresa',
  'Contabilidade mensal',
  'Folha de pagamento',
  'Planejamento tributário',
];

function TickerGroup() {
  return (
    <div className="ticker__group">
      {ITEMS.map((item) => (
        <span key={item}>
          {item} <span aria-hidden="true">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="ticker" role="marquee" aria-label="Serviços oferecidos">
      <div className="ticker__track">
        <TickerGroup />
        <TickerGroup />
      </div>
    </div>
  );
}
