import React, { createContext, useContext, useEffect, useState } from 'react'

const QueueContext = createContext()

const STORAGE_KEY = 'resona:queue:v1'

export function QueueProvider({children}){
  const [queue, setQueue] = useState([])
  const [currentIndex, setCurrentIndex] = useState(null)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)

  useEffect(()=>{
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      if(raw) {
        const parsed = JSON.parse(raw)
        setQueue(parsed.queue || [])
        setCurrentIndex(parsed.currentIndex ?? null)
        setShuffle(parsed.shuffle||false)
        setRepeat(parsed.repeat||false)
      }
    }catch(e){}
  },[])

  useEffect(()=>{
    const payload = {queue, currentIndex, shuffle, repeat}
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  },[queue,currentIndex,shuffle,repeat])

  function addTrack(track){
    setQueue(q=>[...q, track])
    if(currentIndex===null) setCurrentIndex(0)
  }

  function playTrack(idx){
    if(idx<0 || idx>=queue.length) return
    setCurrentIndex(idx)
    // play via YT iframe events (not implemented here)
    window.dispatchEvent(new CustomEvent('resona:play', {detail:{track:queue[idx]}}))
  }

  function playPause(){
    // toggle play/pause via events
    window.dispatchEvent(new CustomEvent('resona:toggle'))
  }

  function pauseTrack(){
    window.dispatchEvent(new CustomEvent('resona:pause'))
  }

  function next(){
    setCurrentIndex(i=>{
      if(i===null) return null
      if(shuffle){
        const ni = Math.floor(Math.random()*queue.length)
        window.dispatchEvent(new CustomEvent('resona:play', {detail:{track:queue[ni]}}))
        return ni
      }
      const ni = i+1
      if(ni>=queue.length){
        if(repeat) return 0
        return i
      }
      window.dispatchEvent(new CustomEvent('resona:play', {detail:{track:queue[ni]}}))
      return ni
    })
  }

  function prev(){
    setCurrentIndex(i=>{
      if(i===null) return null
      const ni = Math.max(0, i-1)
      window.dispatchEvent(new CustomEvent('resona:play', {detail:{track:queue[ni]}}))
      return ni
    })
  }

  function seekTo(seconds){
    window.dispatchEvent(new CustomEvent('resona:seek', {detail:{seconds}}))
  }

  function toggleShuffle(){
    setShuffle(s=>!s)
  }
  function toggleRepeat(){
    setRepeat(r=>!r)
  }

  return (
    <QueueContext.Provider value={{
      queue, currentIndex, shuffle, repeat,
      addTrack, playTrack, pauseTrack, playPause, next, prev, seekTo, toggleShuffle, toggleRepeat
    }}>
      {children}
    </QueueContext.Provider>
  )
}

export const useQueue = ()=> useContext(QueueContext)
