import './Header.css'
import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <div className="header-container">
  <header className="site-header">
    <Link to="/" className="site-link">
      <img className="logo" src="/images/logo.svg" alt="" />
      <h1>My learning journal</h1>
    </Link>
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