// NEW
import './App.css'
import { useState } from 'react'

import Asosiy from './pages/Asosiy'
import Xarita from './pages/Xarita'
import EltuvTwo from './pages/EltuvTwo'
import BottomNav from './components/BottomNav'

function App() {
  const [activeTab, setActiveTab] = useState('sayohatlarim')

  return (
    <>
      {activeTab === 'asosiy' && <Asosiy />}
      {activeTab === 'xarita' && <Xarita />}
      {activeTab === 'sayohatlarim' && <EltuvTwo />}

      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
    </>
  )
}

export default App