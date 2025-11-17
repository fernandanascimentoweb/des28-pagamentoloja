import React, { useState } from 'react'
import './header.css'
import logo from '../../assets/codepay..png'


const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Inicio')

  const toggleMenu = () => setMenuOpen(!menuOpen)

  const handleLinkClick = (link) => {
    setActiveLink(link)
    setMenuOpen(false)
  }


  return (
    <nav>
      <div className={`navbar container ${menuOpen ? 'active' : ''}`}>
          <img src={logo} alt="" />
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li>
              <a href="#" className={activeLink === 'Inicio' ? 'active' : ''} onClick={() => handleLinkClick('Inicio')}>
              Inicio
              </a>
            </li>
            <li>
            <a href="#" className={activeLink === 'Comprar' ? 'active' : ''} onClick={() => handleLinkClick('Comprar')}>
              Comprar
            </a>
            </li>
            <li>
            <a href="#" className={activeLink === 'Contato' ? 'active' : ''} onClick={() => handleLinkClick('Contato')}>
              Contato
            </a>
            </li>
            <li>
            <a href="#" className={activeLink === 'Ajuda' ? 'active' : ''} onClick={() => handleLinkClick('Ajuda')}>
              Ajuda
            </a>
            </li>

          </ul>

        <div className='nav-icons'>
          <div className='lados'>
            <a href="#">Conta</a>
            <i class="fa-solid fa-angle-down"></i>
          </div>
          <div className='lados'>
            <a href="#">2 itens</a>
            <i class="fa-solid fa-cart-shopping"></i>
          </div>
        </div>


        {/* mobile */}
        <div className='menu-toggle' onClick={toggleMenu}>
          {menuOpen ? (
            <i className="fa-solid fa-xmark"></i>
          ) : (
            <i className="fa-solid fa-bars"></i>
          )}
        </div>

      </div>
      
    </nav>
  )
}

export default Header