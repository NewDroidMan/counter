import { useState, useEffect } from 'react'
import ClockComponent from './components/ClockComponent'

function App() {
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let intervalId;
    if (isRunning) {
      intervalId = setInterval(() => {
        setSeconds(prev => prev + 1)
      }, 1000);
    }
    
    // Cleanup interval on pause or component unmount
    return () => clearInterval(intervalId);
  }, [isRunning])

  if (seconds > 59) {
    setSeconds(0)
    setMinutes(prev => prev + 1)
  }
  
  const handleStartTimer = () => {
    setIsRunning(true)
  }

  const handlePauseTimer = () => {
    setIsRunning(false)
  }

  const handleResetTimer = () => {
    setIsRunning(false)
    setSeconds(0)
    setMinutes(0)
    // clearInterval(intervalId);
  }

  return (
    <>
      {minutes < 10 ? '0'+ minutes : minutes}:{seconds < 10 ? '0'+seconds : seconds}
        <button type="button" onClick={handleStartTimer}>Start TImer</button>
        <button type="button" onClick={handlePauseTimer}>Pause TImer</button>
        <button type="button" onClick={handleResetTimer}>Reset TImer</button>

        {/* second component of digital clock */}
        <ClockComponent />
    </>
  )
}

export default App
