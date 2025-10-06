import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'

export default function Header(){
return(
    <header className='header'>
        <div className='logo'>
            <Link to = '/'>
             <span className='logo1'>A</span>
            <span className='logo2'>V</span>
            <span className='logo3'>S</span>
            </Link>
        </div>
        <div className='search-bar'>
            <input type="text" placeholder='Buscar Apartamentos' />
            <div className='search-btn'>
                <ion-icon name="search-outline"></ion-icon>
            </div>
        </div>
        {/*Botões*/ }
      <nav className="navbar">
          <ul>
            <li>
              <Link to='/signin' className="entrarBtn">Entrar</Link>
            </li>

            <li>
              <Link to='/'className="anunciarBtn">Anunciar grátis</Link>
            </li>
            </ul>
        </nav>
    </header>
)
}