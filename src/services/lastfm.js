const KEY = import.meta.env.VITE_LASTFM_API_KEY
export async function getTrackInfo(artist, track){
  if(!KEY) return null
  const url = `https://ws.audioscrobbler.com/2.0/?method=track.getInfo&api_key=${KEY}&artist=${encodeURIComponent(artist)}&track=${encodeURIComponent(track)}&format=json`
  const res = await fetch(url)
  const j = await res.json()
  return j
}
