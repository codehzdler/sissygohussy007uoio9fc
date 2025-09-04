import React, { useState } from 'react'
import { searchYouTube } from '../services/yt'
import { useQueue } from '../state/QueueContext'

export default function Search(){
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])
  const { addTrack } = useQueue()

  async function doSearch(e){
    e.preventDefault()
    if(!q) return
    const res = await searchYouTube(q)
    setResults(res || [])
  }

  return (
    <div>
      <form onSubmit={doSearch} className="mb-4">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search YouTube tracks..." className="w-full p-2 rounded bg-slate-700"/>
      </form>
      <div className="space-y-2">
        {results.map(r=>(
          <div key={r.id} className="p-2 bg-slate-800 rounded flex items-center justify-between">
            <div>
              <div className="font-semibold">{r.title}</div>
              <div className="text-sm text-slate-300">{r.channel}</div>
            </div>
            <div>
              <button onClick={()=>addTrack(r)} className="px-3 py-1 bg-indigo-600 rounded">Add</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
