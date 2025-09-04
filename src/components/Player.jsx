import React, { useEffect, useRef, useState } from 'react'
import { useQueue } from '../state/QueueContext'

export default function Player(){
  const { queue, currentIndex, playTrack, pauseTrack, next, prev, seekTo, toggleShuffle, toggleRepeat, playPause } = useQueue()
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const ytRef = useRef(null)
  const intervalRef = useRef(null)

  // lazy load YT IFrame API
  useEffect(()=>{
    if(window.YT) return
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    document.body.appendChild(s)
  },[])

  useEffect(()=>{
    // update title & dispatch DRP event when playing
    if(queue.length && currentIndex!=null){
      const t = queue[currentIndex]
      if(playing){
        document.title = `${t.title} — Resona`
        window.dispatchEvent(new CustomEvent('resona:drp', {detail:{state:'playing', track:t}}))
      } else {
        document.title = 'Resona'
        window.dispatchEvent(new CustomEvent('resona:drp', {detail:{state:'paused'}}))
      }
    }
  },[playing, queue, currentIndex])

  // simple UI only
  const current = queue[currentIndex] || null

  return (
    <div className="bg-slate-900 p-3 border-t border-slate-800">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-14 h-14 bg-slate-700 rounded" />
          <div>
            <div className="font-semibold">{current?.title || 'No track'}</div>
            <div className="text-sm text-slate-400">{current?.channel || ''}</div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button onClick={prev} className="px-3 py-1 bg-slate-800 rounded">Prev</button>
          <button onClick={()=>{ playPause(); setPlaying(p=>!p)}} className="px-4 py-2 bg-indigo-600 rounded">
            {playing ? 'Pause' : 'Play'}
          </button>
          <button onClick={next} className="px-3 py-1 bg-slate-800 rounded">Next</button>
          <button onClick={toggleShuffle} className="px-2 py-1 bg-slate-800 rounded">Shuffle</button>
          <button onClick={toggleRepeat} className="px-2 py-1 bg-slate-800 rounded">Repeat</button>
        </div>
      </div>
    </div>
  )
}
