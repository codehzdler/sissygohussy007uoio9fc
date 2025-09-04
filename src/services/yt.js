const KEY = import.meta.env.VITE_YT_API_KEY

export async function searchYouTube(q){
  if(!KEY) {
    console.warn('No VITE_YT_API_KEY set')
    return []
  }
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=10&q=${encodeURIComponent(q)}&key=${KEY}`
  const res = await fetch(url)
  const j = await res.json()
  if(!j.items) return []
  return j.items.map(it=>({
    id: it.id.videoId,
    title: it.snippet.title,
    channel: it.snippet.channelTitle
  }))
}
