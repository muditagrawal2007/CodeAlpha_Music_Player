// Simple music player implementation
document.addEventListener('DOMContentLoaded', ()=>{
  const audio = document.getElementById('audio')
  const playBtn = document.getElementById('play')
  const prevBtn = document.getElementById('prev')
  const nextBtn = document.getElementById('next')
  const titleEl = document.getElementById('title')
  const artistEl = document.getElementById('artist')
  const coverEl = document.getElementById('cover')
  const progress = document.getElementById('progress')
  const currentEl = document.getElementById('current')
  const durationEl = document.getElementById('duration')
  const volume = document.getElementById('volume')
  const playlistEl = document.getElementById('playlist')
  const autoplayEl = document.getElementById('autoplay')

  // Sample playlist (use CORS-friendly URLs or local files)
  const tracks = [
    { src: 'https://cdn.freesound.org/previews/569/569333_5121236-lq.mp3', title: 'Calm Loop', artist: 'Sample Artist', cover: '' },
    { src: 'https://cdn.freesound.org/previews/569/569334_5121236-lq.mp3', title: 'Melody', artist: 'Demo Band', cover: '' },
    { src: 'https://cdn.freesound.org/previews/569/569335_5121236-lq.mp3', title: 'Ambient Pad', artist: 'Synth Group', cover: '' }
  ]

  let current = 0

  // Build playlist UI
  function renderPlaylist(){
    playlistEl.innerHTML = ''
    tracks.forEach((t, idx)=>{
      const el = document.createElement('div')
      el.className = 'track'
      if(idx===current) el.classList.add('active')
      el.innerHTML = `<strong>${t.title}</strong><small style="color:var(--muted)">${t.artist}</small>`
      el.addEventListener('click', ()=>{ current = idx; loadTrack(current); play() })
      playlistEl.appendChild(el)
    })
  }

  function loadTrack(i){
    const t = tracks[i]
    audio.src = t.src
    titleEl.textContent = t.title
    artistEl.textContent = t.artist
    coverEl.src = t.cover || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="%23071226"/></svg>'
    updateActive()
  }

  function updateActive(){
    Array.from(playlistEl.children).forEach((c,idx)=>{
      c.classList.toggle('active', idx===current)
    })
  }

  function play(){
    audio.play(); playBtn.textContent = '⏸' }
  function pause(){ audio.pause(); playBtn.textContent = '▶️' }
  function toggle(){ audio.paused?play():pause() }

  playBtn.addEventListener('click', toggle)
  prevBtn.addEventListener('click', ()=>{ current = (current-1+tracks.length)%tracks.length; loadTrack(current); play() })
  nextBtn.addEventListener('click', ()=>{ current = (current+1)%tracks.length; loadTrack(current); play() })

  audio.addEventListener('loadedmetadata', ()=>{
    durationEl.textContent = formatTime(audio.duration)
    progress.max = audio.duration
  })

  audio.addEventListener('timeupdate', ()=>{
    progress.value = audio.currentTime
    currentEl.textContent = formatTime(audio.currentTime)
  })

  progress.addEventListener('input', ()=>{ audio.currentTime = progress.value })
  volume.addEventListener('input', ()=>{ audio.volume = volume.value })

  audio.addEventListener('ended', ()=>{
    if(autoplayEl.checked){ current = (current+1) % tracks.length; loadTrack(current); play() }
    else{ pause(); audio.currentTime = 0 }
  })

  function formatTime(t){
    if(!isFinite(t)) return '0:00'
    const m = Math.floor(t/60)
    const s = Math.floor(t%60).toString().padStart(2,'0')
    return `${m}:${s}`
  }

  // keyboard shortcuts: space for play/pause, left/right for prev/next
  window.addEventListener('keydown', (e)=>{
    if(e.target.tagName==='INPUT') return
    if(e.code==='Space'){ e.preventDefault(); toggle() }
    if(e.key==='ArrowLeft'){ prevBtn.click() }
    if(e.key==='ArrowRight'){ nextBtn.click() }
  })

  // initial load
  renderPlaylist()
  loadTrack(current)
  audio.volume = volume.value
})
