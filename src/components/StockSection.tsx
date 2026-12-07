/*
 * O cartão de estoque é um mockup em HTML/CSS, igual ao design aprovado.
 * Quando o print real estiver pronto, substitua o <StockCard /> por um <Image /> (next/image).
 */

function StockCard() {
  return (
    <div className="stock-card" role="img" aria-label="Tela de exemplo do estoque do mizy com três ingredientes">
      <div aria-hidden="true" style={{ display: "contents" }}>
        <div className="stock-head">
          <strong>Estoque</strong>
          <span>Dados de exemplo</span>
        </div>
        <div className="stock-item">
          <div className="stock-row">
            <span>Farinha de trigo</span>
            <span>1,2 kg</span>
          </div>
          <div className="bar bar-alert">
            <span style={{ width: "14%" }} />
          </div>
          <div className="stock-status">
            <span className="dot dot-alert" />
            Abaixo do necessário para os pedidos da semana
          </div>
        </div>
        <div className="stock-item">
          <div className="stock-row">
            <span>Chocolate 50%</span>
            <span>3,5 kg</span>
          </div>
          <div className="bar">
            <span style={{ width: "62%" }} />
          </div>
        </div>
        <div className="stock-item">
          <div className="stock-row">
            <span>Leite condensado</span>
            <span>24 latas</span>
          </div>
          <div className="bar bar-success">
            <span style={{ width: "88%" }} />
          </div>
          <div className="stock-status">
            <span className="dot dot-success" />
            Estoque suficiente
          </div>
        </div>
      </div>
    </div>
  );
}

export function StockSection() {
  return (
    <section className="container split" aria-labelledby="stock-title">
      <div className="split-copy">
        <h2 id="stock-title">Pare de descobrir a falta de insumo na hora de produzir.</h2>
        <p>
          Cada pedido consome ingredientes do estoque. O mizy mostra o que está acabando e avisa quando um
          pedido marcado não vai ter insumo suficiente.
        </p>
      </div>
      <div className="split-visual">
        <StockCard />
      </div>
    </section>
  );
}
