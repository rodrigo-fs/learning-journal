import './Header.css'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <div className="header-container">
      <header className="site-header">
        <img className="logo" src="/images/logo.svg" alt="My Learning Journal logo" />
        <h1>My learning journal</h1>
      </header>
      <nav>
        <ul>
          <li><NavLink to ="/">HOME</NavLink></li>
          <li><NavLink to ="/about">ABOUT ME</NavLink></li>
        </ul>
      </nav>
    </div>
  )
}

export default Header