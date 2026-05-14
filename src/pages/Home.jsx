import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <nav className='navbar'>
        <h1 className='logo'>SkyCast</h1>

        <div className='nav-links'>
          <a href='#features'>Features</a>
          <Link to='/weather'>Weather App</Link>
        </div>
      </nav>

      <section className='hero'>
        <h1>Weather Beautifully Visualized</h1>

        <p>
          Real-time weather forecasts with a clean modern interface.
        </p>

        <Link to='/weather'>
          <button className='hero-btn'>
            Open Weather App
          </button>
        </Link>
      </section>

      <section className='features' id='features'>
        <div className='feature-card'>
          <h2>Live Weather</h2>
          <p>Get real-time weather updates instantly.</p>
        </div>

        <div className='feature-card'>
          <h2>Fast Search</h2>
          <p>Search any city in seconds.</p>
        </div>

        <div className='feature-card'>
          <h2>Modern UI</h2>
          <p>Responsive and beautiful user interface.</p>
        </div>
      </section>
    </div>
  )
}

export default Home