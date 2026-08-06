import React, { useEffect, useState } from 'react'
import { getAllLocations } from '../data/mockApi'
import '../styles/EltuvTwo.css'

const EltuvTwo = () => {
  const [locations, setLocations] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    getAllLocations().then((data) => {
      setLocations(data)
      const current = data.find((loc) => loc.isCurrent)
      if (current) setSelectedId(current.id)
    })
  }, [])

  return (
    <div className="trips-page">

      <h2 className="trips-title">Mening Sayohatlarim</h2>

      <button
        className="choose-place-btn"
        onClick={() => setExpanded(!expanded)}
      >
        Joy Tanlang
        <svg
          width="14" height="8" viewBox="0 0 14 8" fill="none"
          className={`chevron ${expanded ? 'up' : ''}`}
        >
          <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {expanded && (
        <div className="locations-card">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className={`location-row ${selectedId === loc.id ? 'selected' : ''}`}
              onClick={() => setSelectedId(loc.id)}
            >
              {loc.name}
            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default EltuvTwo