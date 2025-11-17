import React, { useState } from 'react'
import './resumo.css'
import mouse from '../../assets/mouse.png'


export default function Resumo() {
  const [qtd, setQtd] = useState(2);

  return (
    <div className="resumo">
      <h3>Resumo do pedido</h3>

    <div className="resumo-card">
      <img src={mouse} alt="Produto" />
    </div>

    <div className='box'>
      <div className='title'>
        <p>Mouse Gamer Redragon</p>
        <p>R$15,22</p>
      </div>
      
      <div className="qtd-box">
        <button onClick={() => setQtd(qtd - 1)}>-</button>
          <span>{qtd}</span>
        <button onClick={() => setQtd(qtd + 1)}>+</button>
      </div>
    </div>

    <div className='desconto'>
      <input className="cupom" placeholder="Cupom de desconto" />
      <button className="apply">
        Aplicar
      </button>
    </div>

    <div className="info">
      <span>Taxa</span>
      <span>R$3,45</span>
    </div>

    <div className="info">
      <span>Envio</span>
      <span>Grátis</span>
    </div>
    
    <div className="total">
      <span>Total</span>
      <span>R$30,44</span>
    </div>

  </div>
  
  );
}