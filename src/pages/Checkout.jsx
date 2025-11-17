import React, { useState } from 'react'
import { FaUser, FaTruck, FaCreditCard } from "react-icons/fa";
import '../style/checkout.css'
import Conta from './steps/Conta'
import Envio from './steps/Envio'
import Pagamento from './steps/Pagamento'
import Resumo from '../components/Resumo/Resumo'


const Checkout = () => {

    const steps = [
        { id: 1, name: "Conta", icon: <FaUser /> },
        { id: 2, name: "Envio", icon: <FaTruck /> },
        { id: 3, name: "Pagamento", icon: <FaCreditCard /> }
    ];

    const [step, setStep] = useState(1);

    const next = () => setStep(step + 1);
    const prev = () => setStep(step - 1);


        return (
        <div className='container'>
            {/* STEPS HEADER */}
            <div className="steps-header container">
                {steps.map((s, i) => (
                <div key={i} className={`step ${step === i + 1 ? "active" : ""}`}>
                    <span className="step-icon">{s.icon}</span>
                    <span className="step-label">{s.name}</span>
                </div>
            ))}

            </div>

            <div className='checkout-container'>
            {/* ÁREA ESQUERDA */}
            <div className='left'>
                {step === 1 && <Conta next={next} />}
                {step === 2 && <Envio next={next} prev={prev} />}
                {step === 3 && <Pagamento prev={prev} />}
            </div>

            {/* ÁREA DIREITA */}
            <div className='right'>
                <Resumo />
            </div>
            
            </div>
        </div>
    )
}

export default Checkout
