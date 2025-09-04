import React from 'react'

export default function Home(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Welcome to Resona</h1>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-slate-800 rounded-lg">
          <h2 className="text-xl font-semibold">Featured Playlists</h2>
          <p className="mt-2 text-sm text-slate-300">Curated picks and trending mixes.</p>
        </div>
        <div className="p-4 bg-slate-800 rounded-lg">
          <h2 className="text-xl font-semibold">Recently Played</h2>
          <p className="mt-2 text-sm text-slate-300">Your recent tracks will appear here.</p>
        </div>
        <div className="p-4 bg-slate-800 rounded-lg">
          <h2 className="text-xl font-semibold">Discover</h2>
          <p className="mt-2 text-sm text-slate-300">Recommendations powered by Last.fm metadata.</p>
        </div>
      </section>
    </div>
  )
}
