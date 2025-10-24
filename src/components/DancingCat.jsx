import { useState } from 'react'
import catImage from '../assets/images/cat.svg'
import '../styles/animations.css'

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [speed, setSpeed] = useState(1) // 1 = normal, 0.5 = slow, 2 = fast

  const handleToggle = () => {
    setIsAnimating(!isAnimating)
  }

  const handleSpeedChange = (newSpeed) => {
    setSpeed(newSpeed)
  }

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}
        style={{
          '--animation-speed': `${speed}s`
        }}
      >
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
      </div>

      <div className="controls">
        <button className="control-button" onClick={handleToggle}>
          {isAnimating ? 'Stop Dancing' : 'Start Dancing'}
        </button>

        <div className="speed-controls">
          <label className="speed-label">Speed:</label>
          <button
            className={`speed-button ${speed === 0.5 ? 'active' : ''}`}
            onClick={() => handleSpeedChange(0.5)}
          >
            Slow
          </button>
          <button
            className={`speed-button ${speed === 1 ? 'active' : ''}`}
            onClick={() => handleSpeedChange(1)}
          >
            Normal
          </button>
          <button
            className={`speed-button ${speed === 0.3 ? 'active' : ''}`}
            onClick={() => handleSpeedChange(0.3)}
          >
            Fast
          </button>
        </div>
      </div>
    </div>
  )
}

export default DancingCat
