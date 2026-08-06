import React from 'react'
import './BottomNav.css'

const BottomNav = ({ activeTab, onChange }) => {
  return (
    <nav className="bottom-nav">
      <button
        className={`nav-item ${activeTab === 'asosiy' ? 'active' : ''}`}
        onClick={() => onChange('asosiy')}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M3 10.5L11 3L19 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5 9V19H17V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>Asosiy</span>
      </button>

      <button
        className={`nav-item ${activeTab === 'xarita' ? 'active' : ''}`}
        onClick={() => onChange('xarita')}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M8 4L2 6.5V18L8 15.5M8 4L14 6.5M8 4V15.5M14 6.5L20 4V15.5L14 18M14 6.5V18M8 15.5L14 18" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        </svg>
        <span>Xarita</span>
      </button>

      <button
        className={`nav-item ${activeTab === 'sayohatlarim' ? 'active' : ''}`}
        onClick={() => onChange('sayohatlarim')}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="3" y="4" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M6 8H16M6 11H16M6 14H12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
        <span>Sayohatlarim</span>
      </button>
    </nav>
  )
}

export default BottomNav