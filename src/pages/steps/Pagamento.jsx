import React from 'react'
import '../../style/checkout.css'


export default function Pagamento({ prev }) {
  return (
    <div className="form-wrapper">
      <h2>Detalhes do pagamento</h2>

      <label>Usar cartão salvo</label>
      <input type="text" placeholder="Iuri Souza Silva, 736327…" />

      <label>Nome no cartão</label>
      <input type="text" placeholder="Iuri Souza Silva" />

      <label>Número do cartão</label>
      <input type="text" placeholder="123 - 456 - 789 / 0" />

      <div className="flex-row">
        <div>
          <label>Expiração</label>
          <input type="text" placeholder="03 / 24" />
        </div>
        
        <div>
          <label>CVC</label>
          <input type="text" placeholder="123" />
        </div>
      </div>

      <div className="double-btn">
        <button className="cancel" onClick={prev}>
          Voltar
        </button>
        <button className="primary">
          Confirmar pagamento
        </button>
      </div>
    </div>
  );
}