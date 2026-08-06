import React, { useEffect, useState } from 'react'
import { getActiveBuses } from '../data/mockApi'
import '../styles/Asosiy.css'

const StepIcon = ({ icon }) => {
  if (icon === 'walk') {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="2" r="1.6" fill="#fff"/>
        <path d="M5 5L4 9M9 5L10 9M5 5H9L8 12M5 5L4 8M9 5L10 8" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  if (icon === 'bus') {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="2" y="2" width="10" height="8" rx="1.5" stroke="#fff" strokeWidth="1.3"/>
        <circle cx="4.5" cy="11.5" r="1" fill="#fff"/>
        <circle cx="9.5" cy="11.5" r="1" fill="#fff"/>
      </svg>
    )
  }
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

const Asosiy = () => {
  const [buses, setBuses] = useState([])

  useEffect(() => {
    getActiveBuses().then(setBuses)
  }, [])

  return (
    <div className="asosiy-page">
      <h2 className="asosiy-title">Faol Avtobuslar</h2>

      <div className="bus-list">
        {buses.map((bus) => (
          <div key={bus.id} className="bus-card">

            <div className="route-bar">
              <div className="route-bar-row">
                <span className="route-bar-dot" />
                <span className="route-bar-text">{bus.from}</span>
              </div>
              <div className="route-bar-divider" />
              <div className="route-bar-row">
                <span className="route-bar-pin" />
                <span className="route-bar-text">{bus.to}</span>
                <span className="route-bar-km">{bus.totalKm} km</span>
              </div>
            </div>

            <div className="bus-number-tag">{bus.busNumber}</div>

            <div className="timeline">
              {bus.steps.map((step, idx) => (
                <div key={idx} className={`timeline-step ${step.status}`}>
                  <div className="timeline-icon-col">
                    <span className="timeline-icon">
                      <StepIcon icon={step.icon} />
                    </span>
                    {idx < bus.steps.length - 1 && <span className="timeline-line" />}
                  </div>
                  <div className="timeline-text">
                    <p className="timeline-label">{step.label}</p>
                    <span className="timeline-time">{step.time}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Asosiy