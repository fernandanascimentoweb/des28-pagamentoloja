import React from 'react'
import '../../style/checkout.css'


export default function Envio({ next, prev }) {
  return (
    <div className="form-wrapper">
      <h2>Detalhes do envio</h2>

      <label>Usar endereço salvo</label>
      <input type="text" placeholder="Carlos Rodrigo, 345…" />

      <label>Cidade</label>
      <input type="text" placeholder="Guarantã" />

      <label>Rua, Bairro</label>
      <input type="text" placeholder="Manoel Ribeiro, Karoline Ferreira" />


      <div className="flex-row">
        <div>
          <label>Número</label>
          <input type="text" placeholder="123" />
        </div>
        
        <div>
          <label>Estado</label>
          <input type="text" placeholder="São Paulo" />
        </div>
      </div>

      <div className="double-btn">
        <button className="cancel" onClick={prev}>
          Voltar
        </button>
        <button className="primary" onClick={next}>
          Continuar comprando
        </button>
        
      </div>
    </div>
  );
}