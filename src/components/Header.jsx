import './Header.css'

function Header() {
  return (
    <div className="header-container">
      <header className="site-header">
        <img className="logo" src="/images/logo.svg" alt="My Learning Journal logo" />
        <h1>My learning journal</h1>
      </header>
      <nav>
        <ul>
          <li><a href="/">HOME</a></li>
          <li><a href="/about">ABOUT ME</a></li>
        </ul>
      </nav>
    </div>
  )
}

export default Header