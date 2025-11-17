import React from 'react'
import '../../style/checkout.css'


export default function Conta({ next }) {
  return (
    <div className="form-wrapper">
    <h2>Detalhes da conta</h2>

    <label>Email</label>
    <input type="text" placeholder="email@gmail.com" />

    <label>Senha</label>
    <input type="password" placeholder="***********" />


    <div className="double-btn">
      <button className="cancel">
        Cancelar pedido
      </button>
      <button className="primary" onClick={next}>
        Continuar comprando
      </button>
    </div>
    </div>
  );
}