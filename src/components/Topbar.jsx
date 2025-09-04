import React from 'react'

export default function Topbar(){
  return (
    <header className="p-4 border-b border-slate-800 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <input id="global-search" placeholder="Search..." className="p-2 rounded bg-slate-700" />
        <button id="global-search-btn" className="px-3 py-1 bg-indigo-600 rounded">Search</button>
      </div>
      <div>
        <span className="text-slate-400 text-sm">Logged in as: Guest</span>
      </div>
    </header>
  )
}
