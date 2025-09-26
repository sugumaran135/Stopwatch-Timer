import React, { useState, useEffect, useRef } from "react";

export default function StopwatchTimer() {
  // Stopwatch State
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  // Timer State
  const [timerInput, setTimerInput] = useState(60); // in seconds
  const [timerTime, setTimerTime] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Refs for intervals
  const stopwatchRef = useRef(null);
  const timerRef = useRef(null);

  // Stopwatch useEffect
  useEffect(() => {
    if (isRunning) {
      stopwatchRef.current = setInterval(() => {
        setStopwatchTime((prev) => prev + 10); // 10ms update
      }, 10);
    } else {
      clearInterval(stopwatchRef.current);
    }
    return () => clearInterval(stopwatchRef.current);
  }, [isRunning]);

  // Timer useEffect
  useEffect(() => {
    if (isTimerRunning && timerTime > 0) {
      timerRef.current = setInterval(() => {
        setTimerTime((prev) => prev - 1);
      }, 1000);
    } else if (timerTime === 0) {
      clearInterval(timerRef.current);
      alert("⏰ Timer finished!");
      setIsTimerRunning(false);
    }
    return () => clearInterval(timerRef.current);
  }, [isTimerRunning, timerTime]);


  // Format time helper
  const formatTime = (time) => {
    const ms = ("0" + ((time / 10) % 100)).slice(-2);
    const s = ("0" + Math.floor((time / 1000) % 60)).slice(-2);
    const m = ("0" + Math.floor((time / 60000) % 60)).slice(-2);
    return `${m}:${s}.${ms}`;
  };

  return (
    <div className="container">
      <h1 style={{
        fontSize: '2.25rem',
        fontWeight: 'bold',
        marginBottom: '2rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #60a5fa 0%, #8b5cf6 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent'
      }}>
        ⏱ Stopwatch & Timer
      </h1>

      {/* Stopwatch Section */}
      <div className="card">
        <h2 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#d1d5db'
        }}>Stopwatch</h2>
        <div className="timer-display">
          {formatTime(stopwatchTime)}
        </div>
        <div className="button-grid">
          {!isRunning ? (
            <button
              onClick={() => setIsRunning(true)}
              className="btn-start"
            >
              Start
            </button>
          ) : (
            <button
              onClick={() => setIsRunning(false)}
              className="btn-pause"
            >
              Pause
            </button>
          )}
          <button
            onClick={() => {
              setIsRunning(false);
              setStopwatchTime(0);
            }}
            className="btn-reset"
          >
            Reset
          </button>
          <button
            onClick={() => setLaps([...laps, formatTime(stopwatchTime)])}
            className="btn-lap"
          >
            Lap
          </button>
        </div>
        {laps.length > 0 && (
          <div className="lap-list">
            <h3>LAPS</h3>
            <ul>
              {laps.map((lap, i) => (
                <li key={i}>
                  <span className="lap-number">Lap {i + 1}</span>
                  <span className="lap-time">{lap}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Timer Section */}
      <div className="card timer-container">
        <h2 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          marginBottom: '1rem',
          color: '#d1d5db'
        }}>Countdown Timer</h2>
        <div className="timer-display" style={{ background: 'linear-gradient(135deg, #67e8f9 0%, #3b82f6 100%)' }}>
          {Math.floor(timerTime / 60)}:{(timerTime % 60).toString().padStart(2, '0')}
        </div>
        <input
          type="number"
          min="1"
          value={timerInput}
          onChange={(e) => setTimerInput(Number(e.target.value))}
          style={{
            backgroundColor: 'rgba(55, 65, 81, 0.8)',
            border: '1px solid #4b5563',
            color: 'white',
            textAlign: 'center',
            fontSize: '1.25rem',
            padding: '1rem 1.5rem',
            borderRadius: '0.75rem',
            margin: '0 auto 1.5rem',
            display: 'block',
            width: '100%',
            maxWidth: '20rem',
            transition: 'all 0.2s ease-in-out'
          }}
          placeholder="Enter seconds"
        />
        <div className="button-grid">
          {!isTimerRunning ? (
            <button
              onClick={() => {
                setTimerTime(timerInput);
                setIsTimerRunning(true);
              }}
              className="btn-start"
            >
              Start
            </button>
          ) : (
            <button
              onClick={() => setIsTimerRunning(false)}
              className="btn-pause"
            >
              Pause
            </button>
          )}
          <button
            onClick={() => {
              setIsTimerRunning(false);
              setTimerTime(timerInput);
            }}
            className="btn-reset"
          >
            Reset
          </button>
        </div>
      </div>

      <style jsx="true" global="true">{
        `
        /* Custom Scrollbar */
        .lap-list ul::-webkit-scrollbar {
          width: 6px;
        }
        .lap-list ul::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
        }
        .lap-list ul::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
        }
        .lap-list ul::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        
        /* Animation for timer */
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        
        .timer-display {
          animation: pulse 2s infinite;
        }
        
        /* Responsive adjustments */
        @media (max-width: 480px) {
          .button-grid {
            grid-template-columns: 1fr;
          }
          
          .timer-display {
            font-size: 3rem;
          }
        }
        `
      }</style>
    </div>
  );
}
