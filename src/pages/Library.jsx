import React from 'react'
import { useQueue } from '../state/QueueContext'

export default function Library(){
  const { queue } = useQueue()
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Library</h2>
      <div className="space-y-2">
        {queue.map((t,i)=>(
          <div key={t.id} className="p-2 bg-slate-800 rounded flex justify-between">
            <div>
              <div className="font-semibold">{t.title}</div>
              <div className="text-sm text-slate-300">{t.channel}</div>
            </div>
            <div className="text-sm text-slate-300">#{i+1}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
