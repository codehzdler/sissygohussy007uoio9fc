import React from 'react'

export default function Sidebar(){
  function navClick(name){
    // naive: swap main content by replacing innerHTML (simple demo)
    const main = document.querySelector('main')
    if(!main) return
    if(name==='home') main.innerHTML = '<div class="p-4"><h1 class="text-3xl font-bold">Home</h1></div>'
    if(name==='search') main.innerHTML = '<div class="p-4"><h1 class="text-3xl font-bold">Search</h1></div><div class="p-4"><div id="search-root"></div></div>'
    if(name==='library') main.innerHTML = '<div class="p-4"><h1 class="text-3xl font-bold">Library</h1></div>'
    if(name==='settings') main.innerHTML = '<div class="p-4"><h1 class="text-3xl font-bold">Settings</h1></div>'
  }

  return (
    <aside className="w-64 bg-slate-900 p-4 hidden md:block">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Resona</h2>
      </div>
      <nav className="space-y-2">
        <button onClick={()=>navClick('home')} className="w-full text-left p-2 rounded hover:bg-slate-800">Home</button>
        <button onClick={()=>navClick('search')} className="w-full text-left p-2 rounded hover:bg-slate-800">Search</button>
        <button onClick={()=>navClick('library')} className="w-full text-left p-2 rounded hover:bg-slate-800">Library</button>
        <button onClick={()=>navClick('settings')} className="w-full text-left p-2 rounded hover:bg-slate-800">Settings</button>
      </nav>
    </aside>
  )
}
