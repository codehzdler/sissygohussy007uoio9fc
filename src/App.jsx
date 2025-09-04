import React, { useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Player from './components/Player'
import Home from './pages/Home'
import Search from './pages/Search'
import Library from './pages/Library'
import Settings from './pages/Settings'
import { QueueProvider } from './state/QueueContext'

const EXPIRE_DATE = new Date('2025-10-24T00:00:00+05:30') // 24/10/2025 IST

export default function App(){
  useEffect(()=>{
    const now = new Date()
    if(now > EXPIRE_DATE){
      // hard expiry redirect
      window.location.href = 'https://hzndler.github.io/resona/'
    }
  },[])

  return (
    <QueueProvider>
      <div className="min-h-screen flex flex-col">
        <div className="flex flex-1">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Topbar />
            <main className="p-4 flex-1 overflow-auto">
              <Home />
            </main>
          </div>
        </div>
        <Player />
      </div>
    </QueueProvider>
  )
}
