import React from 'react'
import '../styles/Xarita.css'

const Xarita = () => {
  return (
    <div className="xarita-page">
      <div className="map-placeholder">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <rect x="10" y="10" width="100" height="100" rx="12" stroke="#3eae6f" strokeWidth="3"/>
          <path d="M25 80L45 55L65 70L95 35" stroke="#3eae6f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="95" cy="35" r="6" fill="#3eae6f"/>
        </svg>
        <p>Xarita tez orada shu yerda bo'ladi</p>
      </div>
    </div>
  )
}

export default Xarita