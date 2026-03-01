import { useState } from 'react'
import './App.css'

function App() {
  const [happiness, setHappiness] = useState(50)
  const [berries, setBerries] = useState(10)
  const [activities, setActivities] = useState([])

  const addActivity = (activity) => {
    setActivities([...activities, activity])
    setHappiness(Math.min(100, happiness + 10))
    setBerries(berries - 1)
  }

  const eatBerry = () => {
    if (berries > 0) {
      setBerries(berries - 1)
      setHappiness(Math.min(100, happiness + 5))
      addActivity('🍓 Comió una baya')
    }
  }

  const washHands = () => {
    setHappiness(Math.min(100, happiness + 15))
    addActivity('💧 Lavó sus manitas')
  }

  const play = () => {
    setHappiness(Math.min(100, happiness + 20))
    addActivity('🎾 Jugó con una pelota')
  }

  const sleep = () => {
    setHappiness(Math.min(100, happiness + 25))
    setBerries(berries + 3)
    addActivity('😴 Tomó una siesta')
  }

  const findBerries = () => {
    const found = Math.floor(Math.random() * 5) + 1
    setBerries(berries + found)
    setHappiness(Math.min(100, happiness + 10))
    addActivity(`🔍 Encontró ${found} bayas`)
  }

  return (
    <div className="raccoon-app">
      <header className="header">
        <h1>🦝 Ivana la Mapache Feliz 🦝</h1>
        <p>¡Ayuda a Ivana a ser la mapache más feliz del bosque!</p>
      </header>

      <main className="main-content">
        <section className="raccoon-status">
          <div className="status-card">
            <h2>Estado de Ivana</h2>
            <div className="status-item">
              <span>😊 Felicidad:</span>
              <div className="progress-bar">
                <div 
                  className="progress-fill happiness" 
                  style={{ width: `${happiness}%` }}
                ></div>
              </div>
              <span>{happiness}%</span>
            </div>
            <div className="status-item">
              <span>🍓 Bayas:</span>
              <span className="berry-count">{berries}</span>
            </div>
          </div>
        </section>

        <section className="raccoon-image">
          <div className="raccoon-emoji">
            {happiness >= 80 ? '🦝😄' : happiness >= 50 ? '🦝😊' : happiness >= 20 ? '🦝😐' : '🦝😢'}
          </div>
          <p className="raccoon-mood">
            {happiness >= 80 ? '¡Ivana está súper feliz!' : 
             happiness >= 50 ? 'Ivana está contenta' : 
             happiness >= 20 ? 'Ivana está neutral' : 
             'Ivana está triste, ayúdala!'}
          </p>
        </section>

        <section className="actions">
          <h2>Acciones</h2>
          <div className="action-buttons">
            <button onClick={eatBerry} disabled={berries === 0} className="action-btn eat">
              🍓 Comer baya
            </button>
            <button onClick={washHands} className="action-btn wash">
              💧 Lavarse manitas
            </button>
            <button onClick={play} className="action-btn play">
              🎾 Jugar
            </button>
            <button onClick={sleep} className="action-btn sleep">
              😴 Dormir siesta
            </button>
            <button onClick={findBerries} className="action-btn find">
              🔍 Buscar bayas
            </button>
          </div>
        </section>

        {activities.length > 0 && (
          <section className="activities">
            <h2>Actividades Recientes</h2>
            <div className="activity-list">
              {activities.slice(-5).reverse().map((activity, index) => (
                <div key={index} className="activity-item">
                  {activity}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>🌳 Creado con amor para Ivana la mapache 🌳</p>
      </footer>
    </div>
  )
}

export default App
