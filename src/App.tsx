import { useState, useRef, useEffect } from 'react'
import {
  Home, Compass, Library, Heart, ListMusic, Search, Bell, ChevronRight,
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Plus,
  Mic2, Radio, TrendingUp, Sparkles, Zap, Music2,
  Clock, Share2, Download, X, Check
} from 'lucide-react'

// ─── Data ────────────────────────────────────────────────────────────────────

const MOODS = [
  { id: 'all', label: 'All Vibes', emoji: '🎵', color: '#8B5CF6', glow: '#8B5CF626' },
  { id: 'euphoric', label: 'Euphoric', emoji: '✨', color: '#F59E0B', glow: '#F59E0B26' },
  { id: 'melancholic', label: 'Melancholic', emoji: '🌧️', color: '#60A5FA', glow: '#60A5FA26' },
  { id: 'energetic', label: 'Energetic', emoji: '⚡', color: '#EF4444', glow: '#EF444426' },
  { id: 'chill', label: 'Chill', emoji: '🌊', color: '#2DD4BF', glow: '#2DD4BF26' },
  { id: 'focus', label: 'Focus', emoji: '🎯', color: '#A855F7', glow: '#A855F726' },
  { id: 'romantic', label: 'Romantic', emoji: '🌹', color: '#F472B6', glow: '#F472B626' },
  { id: 'nostalgic', label: 'Nostalgic', emoji: '🍂', color: '#FB923C', glow: '#FB923C26' },
]

const TRACKS = [
  {
    id: 1, title: 'Midnight Drift', artist: 'Neon Vessel', album: 'Lucid Hours',
    duration: '4:12', durationSec: 252, mood: 'melancholic', plays: '2.4M',
    bpm: 92, key: 'Am',
    cover: 'https://images.unsplash.com/photo-1761104169769-1aefefbcb5f2?w=400&h=400&fit=crop&auto=format',
  },
  {
    id: 2, title: 'Solar Flare', artist: 'Parallax Drive', album: 'Zenith',
    duration: '3:28', durationSec: 208, mood: 'energetic', plays: '5.1M',
    bpm: 138, key: 'F#',
    cover: 'https://images.unsplash.com/photo-1773875391885-0e5bd98efa9c?w=400&h=400&fit=crop&auto=format',
  },
  {
    id: 3, title: 'Amber Glass', artist: 'Sable &amp; Mist', album: 'Residue',
    duration: '5:04', durationSec: 304, mood: 'nostalgic', plays: '1.8M',
    bpm: 76, key: 'G',
    cover: 'https://images.unsplash.com/photo-1602821485286-4a6520cca299?w=400&h=400&fit=crop&auto=format',
  },
  {
    id: 4, title: 'Tidal Pull', artist: 'Coast of Ruin', album: 'Undertow',
    duration: '3:55', durationSec: 235, mood: 'chill', plays: '3.3M',
    bpm: 85, key: 'Dm',
    cover: 'https://images.unsplash.com/photo-1602821485213-9275acca9ed4?w=400&h=400&fit=crop&auto=format',
  },
  {
    id: 5, title: 'Velvet Signal', artist: 'Oria', album: 'Dusk Protocol',
    duration: '4:37', durationSec: 277, mood: 'focus', plays: '890K',
    bpm: 110, key: 'Bm',
    cover: 'https://images.unsplash.com/photo-1762690717456-f001910fbddb?w=400&h=400&fit=crop&auto=format',
  },
  {
    id: 6, title: 'Golden Frequency', artist: 'VALE', album: 'Sunrise Protocol',
    duration: '3:18', durationSec: 198, mood: 'euphoric', plays: '7.2M',
    bpm: 128, key: 'C',
    cover: 'https://images.unsplash.com/photo-1687844599821-e0eceea6f6a1?w=400&h=400&fit=crop&auto=format',
  },
  {
    id: 7, title: 'Breathe Into Red', artist: 'June Morales', album: 'Fervor',
    duration: '4:50', durationSec: 290, mood: 'romantic', plays: '1.1M',
    bpm: 68, key: 'E',
    cover: 'https://images.unsplash.com/photo-1618601594476-cf0c3b1ab8c1?w=400&h=400&fit=crop&auto=format',
  },
  {
    id: 8, title: 'Phase Collapse', artist: 'Estrual', album: 'N/A',
    duration: '6:22', durationSec: 382, mood: 'focus', plays: '420K',
    bpm: 95, key: 'F#m',
    cover: 'https://images.unsplash.com/photo-1766068472910-961ff06b864d?w=400&h=400&fit=crop&auto=format',
  },
]

const PLAYLISTS = [
  { id: 1, name: 'Late Night Drive', count: 24, color: '#8B5CF6' },
  { id: 2, name: 'Deep Focus Block', count: 18, color: '#06B6D4' },
  { id: 3, name: 'Summer Sessions', count: 31, color: '#F59E0B' },
  { id: 4, name: 'Heartbreak Hours', count: 14, color: '#EC4899' },
]

const NAV = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'library', label: 'Library', icon: Library },
  { id: 'favorites', label: 'Favorites', icon: Heart },
  { id: 'playlists', label: 'Playlists', icon: ListMusic },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

function fmtSec(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function TrackCover({ src, alt, size = 48, playing = false }: { src: string; alt: string; size?: number; playing?: boolean }) {
  return (
    <div
      className="relative flex-shrink-0 rounded-lg overflow-hidden bg-[#1A1A28]"
      style={{ width: size, height: size }}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      {playing && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <div className="flex gap-[3px] items-end h-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-[3px] rounded-full bg-[#A78BFA]"
                style={{
                  height: `${40 + Math.sin(Date.now() / 200 + i) * 40}%`,
                  animation: `equalize ${0.6 + i * 0.15}s ease-in-out infinite alternate`,
                  animationDelay: `${i * 0.1}s`,
                  background: '#A78BFA',
                  minHeight: '4px',
                  maxHeight: '16px',
                  flex: '0 0 3px',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function TrackRow({
  track, index, isPlaying, onPlay, liked, onLike,
}: {
  track: typeof TRACKS[0]; index: number; isPlaying: boolean;
  onPlay: () => void; liked: boolean; onLike: () => void;
}) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className="track-row group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors"
      style={{ background: isPlaying ? 'rgba(139,92,246,0.1)' : hov ? 'rgba(255,255,255,0.04)' : 'transparent' }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onDoubleClick={onPlay}
    >
      <div className="w-6 text-center flex-shrink-0">
        <span className="track-num text-sm" style={{ color: isPlaying ? '#A78BFA' : '#6B7280' }}>
          {isPlaying ? '♫' : index + 1}
        </span>
        <button
          className="track-play items-center justify-center text-white"
          onClick={onPlay}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>
      <TrackCover src={track.cover} alt={track.title} size={40} playing={isPlaying} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: isPlaying ? '#A78BFA' : '#F4F4FF' }}>
          {track.title}
        </p>
        <p className="text-xs truncate" style={{ color: '#6B7280' }}>{track.artist}</p>
      </div>
      <div className="hidden md:flex items-center gap-6 text-xs" style={{ color: '#4B5563' }}>
        <span className="hidden lg:block truncate max-w-[120px]">{track.album}</span>
        <span>{track.plays}</span>
        <button
          onClick={e => { e.stopPropagation(); onLike(); }}
          className="transition-colors"
          style={{ color: liked ? '#EC4899' : '#4B5563' }}
        >
          <Heart size={14} fill={liked ? '#EC4899' : 'none'} />
        </button>
        <span>{track.duration}</span>
      </div>
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeMood, setActiveMood] = useState('all')
  const [activeNav, setActiveNav] = useState('discover')
  const [currentTrack, setCurrentTrack] = useState(TRACKS[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(42)
  const [volume, setVolume] = useState(78)
  const [liked, setLiked] = useState<Set<number>>(new Set([2, 6]))
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [search, setSearch] = useState('')
  const [showQueue, setShowQueue] = useState(true)
  const [addedToast, setAddedToast] = useState<string | null>(null)

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) { setIsPlaying(false); return 0 }
          return p + (100 / currentTrack.durationSec) * 0.5
        })
      }, 500)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isPlaying, currentTrack])

  function playTrack(t: typeof TRACKS[0]) {
    if (t.id === currentTrack.id) { setIsPlaying(p => !p); return }
    setCurrentTrack(t); setProgress(0); setIsPlaying(true)
  }

  function skipNext() {
    const idx = TRACKS.findIndex(t => t.id === currentTrack.id)
    const next = TRACKS[(idx + 1) % TRACKS.length]
    setCurrentTrack(next); setProgress(0); setIsPlaying(true)
  }
  function skipPrev() {
    const idx = TRACKS.findIndex(t => t.id === currentTrack.id)
    const prev = TRACKS[(idx - 1 + TRACKS.length) % TRACKS.length]
    setCurrentTrack(prev); setProgress(0); setIsPlaying(true)
  }

  function toggleLike(id: number) {
    setLiked(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  function addToPlaylist(trackTitle: string) {
    setAddedToast(`"${trackTitle}" added to playlist`)
    setTimeout(() => setAddedToast(null), 2500)
  }

  const filteredTracks = TRACKS.filter(t =>
    (activeMood === 'all' || t.mood === activeMood) &&
    (search === '' || t.title.toLowerCase().includes(search.toLowerCase()) || t.artist.toLowerCase().includes(search.toLowerCase()))
  )

  const featuredTrack = TRACKS[5]
  const aiPicks = TRACKS.slice(0, 4)

  const progressSec = Math.round((progress / 100) * currentTrack.durationSec)

  return (
    <div className="flex flex-col h-screen" style={{ background: '#08080E', fontFamily: "'Inter', sans-serif" }}>
      {/* Toast */}
      {addedToast && (
        <div
          className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium"
          style={{ background: '#8B5CF6', color: '#fff', boxShadow: '0 4px 24px rgba(139,92,246,0.4)' }}
        >
          <Check size={14} />
          {addedToast}
        </div>
      )}

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* ── Sidebar ── */}
        <aside
          className="flex-shrink-0 flex flex-col py-6 px-4 gap-8"
          style={{ width: 220, background: '#0C0C14', borderRight: '1px solid rgba(255,255,255,0.05)' }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2.5 px-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)' }}
            >
              <Music2 size={16} color="#fff" />
            </div>
            <span className="font-bold text-lg tracking-tight" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
              Echoes
            </span>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-1">
            {NAV.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left w-full"
                style={{
                  color: activeNav === id ? '#A78BFA' : '#6B7280',
                  background: activeNav === id ? 'rgba(139,92,246,0.12)' : 'transparent',
                }}
                onClick={() => setActiveNav(id)}
              >
                <Icon size={18} />
                {label}
                {activeNav === id && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />}
              </button>
            ))}
          </nav>

          {/* Playlists */}
          <div className="flex-1 min-h-0">
            <div className="flex items-center justify-between px-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#4B5563' }}>
                Playlists
              </span>
              <button className="text-[#6B7280] hover:text-[#A78BFA] transition-colors">
                <Plus size={15} />
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {PLAYLISTS.map(pl => (
                <button
                  key={pl.id}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm w-full text-left hover:bg-white/5 transition-colors"
                  style={{ color: '#9CA3AF' }}
                >
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: pl.color }} />
                  <span className="truncate">{pl.name}</span>
                  <span className="ml-auto text-xs" style={{ color: '#4B5563' }}>{pl.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Spotify badge */}
          <div
            className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium"
            style={{ background: 'rgba(30,215,96,0.1)', color: '#1ED760', border: '1px solid rgba(30,215,96,0.2)' }}
          >
            <div className="w-4 h-4 rounded-full bg-[#1ED760] flex items-center justify-center">
              <Music2 size={8} color="#000" />
            </div>
            Spotify Connected
          </div>
        </aside>

        {/* ── Main content ── */}
        <main className="flex-1 overflow-y-auto" style={{ background: '#08080E' }}>
          {/* Top bar */}
          <div
            className="sticky top-0 z-20 flex items-center gap-4 px-8 py-4"
            style={{ background: 'rgba(8,8,14,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
          >
            <div
              className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl"
              style={{ background: '#111118', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <Search size={16} color="#4B5563" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search tracks, artists, moods…"
                className="flex-1 bg-transparent text-sm outline-none placeholder-[#4B5563]"
                style={{ color: '#F4F4FF' }}
              />
              {search && (
                <button onClick={() => setSearch('')} className="text-[#4B5563] hover:text-[#9CA3AF]">
                  <X size={14} />
                </button>
              )}
            </div>
            <button
              className="p-2.5 rounded-xl hover:bg-white/5 transition-colors relative"
              style={{ color: '#6B7280' }}
            >
              <Bell size={18} />
              <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
            </button>
            <div
              className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)' }}
            />
          </div>

          <div className="px-8 py-6 space-y-10">
            {/* Greeting + AI badge */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium mb-1" style={{ color: '#6B7280' }}>Good evening</p>
                <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
                  What&apos;s your sound{' '}
                  <span className="shimmer-text">tonight?</span>
                </h1>
              </div>
              <div
                className="flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold"
                style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', color: '#A78BFA' }}
              >
                <Sparkles size={13} />
                AI Curator Active
              </div>
            </div>

            {/* Mood chips */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap size={15} color="#8B5CF6" />
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#4B5563' }}>
                  Current Mood
                </span>
              </div>
              <div className="flex gap-2.5 flex-wrap">
                {MOODS.map(mood => (
                  <button
                    key={mood.id}
                    className="mood-chip flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                    style={{
                      background: activeMood === mood.id ? mood.color + '30' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${activeMood === mood.id ? mood.color + '60' : 'rgba(255,255,255,0.07)'}`,
                      color: activeMood === mood.id ? mood.color : '#9CA3AF',
                      boxShadow: activeMood === mood.id ? `0 0 16px ${mood.glow}` : 'none',
                    }}
                    onClick={() => setActiveMood(mood.id)}
                  >
                    <span>{mood.emoji}</span>
                    {mood.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured track hero */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ height: 220, cursor: 'pointer' }}
              onClick={() => playTrack(featuredTrack)}
            >
              <img
                src="https://images.unsplash.com/photo-1687844599821-e0eceea6f6a1?w=1200&h=400&fit=crop&auto=format"
                alt="Featured"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(90deg, rgba(8,8,14,0.95) 0%, rgba(8,8,14,0.5) 50%, transparent 100%)' }}
              />
              <div className="absolute inset-0 flex items-center px-8 gap-6">
                <div>
                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-3"
                    style={{ background: 'rgba(139,92,246,0.3)', color: '#C4B5FD', border: '1px solid rgba(139,92,246,0.4)' }}
                  >
                    <Radio size={11} />
                    Featured Track
                  </div>
                  <h2 className="text-4xl font-bold tracking-tight mb-1" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
                    {featuredTrack.title}
                  </h2>
                  <p className="text-base mb-4" style={{ color: '#9CA3AF' }}>
                    {featuredTrack.artist} · {featuredTrack.album}
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
                      style={{ background: '#8B5CF6', color: '#fff', boxShadow: '0 4px 20px rgba(139,92,246,0.4)' }}
                      onClick={e => { e.stopPropagation(); playTrack(featuredTrack) }}
                    >
                      {isPlaying && currentTrack.id === featuredTrack.id ? <Pause size={16} /> : <Play size={16} />}
                      {isPlaying && currentTrack.id === featuredTrack.id ? 'Playing' : 'Play Now'}
                    </button>
                    <button
                      className="p-2.5 rounded-full hover:bg-white/10 transition-colors"
                      style={{ color: liked.has(featuredTrack.id) ? '#EC4899' : '#9CA3AF', border: '1px solid rgba(255,255,255,0.1)' }}
                      onClick={e => { e.stopPropagation(); toggleLike(featuredTrack.id) }}
                    >
                      <Heart size={16} fill={liked.has(featuredTrack.id) ? '#EC4899' : 'none'} />
                    </button>
                    <button
                      className="p-2.5 rounded-full hover:bg-white/10 transition-colors"
                      style={{ color: '#9CA3AF', border: '1px solid rgba(255,255,255,0.1)' }}
                      onClick={e => { e.stopPropagation(); addToPlaylist(featuredTrack.title) }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div className="ml-auto hidden md:flex items-center gap-6 text-sm" style={{ color: '#6B7280' }}>
                  <div className="text-center">
                    <div className="text-lg font-bold" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
                      {featuredTrack.bpm}
                    </div>
                    <div className="text-xs uppercase tracking-wider">BPM</div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div className="text-center">
                    <div className="text-lg font-bold" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
                      {featuredTrack.key}
                    </div>
                    <div className="text-xs uppercase tracking-wider">Key</div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div className="text-center">
                    <div className="text-lg font-bold" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
                      {featuredTrack.plays}
                    </div>
                    <div className="text-xs uppercase tracking-wider">Plays</div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Picks */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} color="#A78BFA" />
                  <h2 className="text-lg font-bold tracking-tight" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
                    AI Picks For You
                  </h2>
                </div>
                <button className="flex items-center gap-1 text-sm hover:text-[#A78BFA] transition-colors" style={{ color: '#6B7280' }}>
                  See all <ChevronRight size={15} />
                </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {aiPicks.map(track => (
                  <div
                    key={track.id}
                    className="card-hover rounded-xl overflow-hidden cursor-pointer"
                    style={{ background: '#111118', border: '1px solid rgba(255,255,255,0.06)' }}
                    onClick={() => playTrack(track)}
                  >
                    <div className="relative aspect-square">
                      <img src={track.cover} alt={track.title} className="w-full h-full object-cover" />
                      <div
                        className="absolute inset-0 flex items-end p-3"
                        style={{ background: 'linear-gradient(to top, rgba(8,8,14,0.85) 0%, transparent 60%)' }}
                      >
                        <div className="w-full flex items-center justify-between">
                          <button
                            className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                            style={{ background: currentTrack.id === track.id && isPlaying ? '#8B5CF6' : 'rgba(139,92,246,0.8)' }}
                            onClick={e => { e.stopPropagation(); playTrack(track) }}
                          >
                            {currentTrack.id === track.id && isPlaying ? <Pause size={14} color="#fff" /> : <Play size={14} color="#fff" />}
                          </button>
                          <button
                            onClick={e => { e.stopPropagation(); toggleLike(track.id) }}
                            style={{ color: liked.has(track.id) ? '#EC4899' : 'rgba(255,255,255,0.6)' }}
                          >
                            <Heart size={16} fill={liked.has(track.id) ? '#EC4899' : 'none'} />
                          </button>
                        </div>
                      </div>
                      {currentTrack.id === track.id && isPlaying && (
                        <div
                          className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-semibold"
                          style={{ background: '#8B5CF6', color: '#fff' }}
                        >
                          Now
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="font-semibold text-sm truncate" style={{ color: '#F4F4FF' }}>{track.title}</p>
                      <p className="text-xs truncate mt-0.5" style={{ color: '#6B7280' }}>{track.artist}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className="text-xs px-2 py-0.5 rounded-full capitalize"
                          style={{
                            background: MOODS.find(m => m.id === track.mood)?.color + '20',
                            color: MOODS.find(m => m.id === track.mood)?.color,
                          }}
                        >
                          {track.mood}
                        </span>
                        <span className="text-xs ml-auto" style={{ color: '#4B5563' }}>{track.duration}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Track list */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} color="#2DD4BF" />
                  <h2 className="text-lg font-bold tracking-tight" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
                    {activeMood === 'all' ? 'Trending Now' : `${MOODS.find(m => m.id === activeMood)?.label} Picks`}
                  </h2>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(45,212,191,0.15)', color: '#2DD4BF' }}
                  >
                    {filteredTracks.length} tracks
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs" style={{ color: '#4B5563' }}>
                  <span className="hidden md:block">Title</span>
                  <span className="hidden lg:block ml-12">Album</span>
                  <span className="ml-6">Plays</span>
                  <Heart size={12} className="ml-5" />
                  <Clock size={12} className="ml-5" />
                </div>
              </div>
              <div className="space-y-1">
                {(filteredTracks.length > 0 ? filteredTracks : TRACKS).map((track, i) => (
                  <TrackRow
                    key={track.id}
                    track={track}
                    index={i}
                    isPlaying={currentTrack.id === track.id && isPlaying}
                    onPlay={() => playTrack(track)}
                    liked={liked.has(track.id)}
                    onLike={() => toggleLike(track.id)}
                  />
                ))}
                {filteredTracks.length === 0 && (
                  <div className="py-16 text-center" style={{ color: '#4B5563' }}>
                    <Music2 size={32} className="mx-auto mb-3 opacity-40" />
                    <p className="text-sm">No tracks match your search</p>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom spacer for player */}
            <div className="h-4" />
          </div>
        </main>

        {/* ── Right Queue Panel ── */}
        {showQueue && (
          <aside
            className="hidden lg:flex flex-col flex-shrink-0 py-6 px-4 gap-6"
            style={{ width: 280, background: '#0C0C14', borderLeft: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
                Up Next
              </span>
              <button onClick={() => setShowQueue(false)} className="hover:text-[#9CA3AF] transition-colors" style={{ color: '#4B5563' }}>
                <X size={16} />
              </button>
            </div>

            {/* Now playing card */}
            <div
              className="rounded-2xl overflow-hidden relative"
              style={{ background: '#16161F', border: '1px solid rgba(139,92,246,0.2)' }}
            >
              <img src={currentTrack.cover} alt={currentTrack.title} className="w-full aspect-square object-cover" />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(22,22,31,1) 0%, rgba(22,22,31,0.3) 50%, transparent 100%)' }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="font-bold text-base truncate" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>
                  {currentTrack.title}
                </p>
                <p className="text-sm truncate" style={{ color: '#9CA3AF' }}>{currentTrack.artist}</p>
                <div className="flex items-center gap-2 mt-3">
                  <button onClick={() => toggleLike(currentTrack.id)} style={{ color: liked.has(currentTrack.id) ? '#EC4899' : '#6B7280' }}>
                    <Heart size={16} fill={liked.has(currentTrack.id) ? '#EC4899' : 'none'} />
                  </button>
                  <button className="hover:text-[#9CA3AF] transition-colors ml-auto" style={{ color: '#6B7280' }}
                    onClick={() => addToPlaylist(currentTrack.title)}>
                    <Plus size={16} />
                  </button>
                  <button className="hover:text-[#9CA3AF] transition-colors" style={{ color: '#6B7280' }}>
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Track metadata */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'BPM', value: String(currentTrack.bpm) },
                { label: 'Key', value: currentTrack.key },
                { label: 'Mood', value: currentTrack.mood },
              ].map(({ label, value }) => (
                <div key={label} className="rounded-xl p-3 text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="text-base font-semibold capitalize" style={{ fontFamily: "'Outfit', sans-serif", color: '#F4F4FF' }}>{value}</div>
                  <div className="text-xs mt-0.5 uppercase tracking-wider" style={{ color: '#4B5563' }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Queue */}
            <div className="flex-1 overflow-y-auto">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4B5563' }}>Queue</p>
              <div className="space-y-1">
                {TRACKS.filter(t => t.id !== currentTrack.id).slice(0, 5).map(track => (
                  <button
                    key={track.id}
                    className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors text-left"
                    onClick={() => playTrack(track)}
                  >
                    <TrackCover src={track.cover} alt={track.title} size={36} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate" style={{ color: '#C4C4D8' }}>{track.title}</p>
                      <p className="text-xs truncate" style={{ color: '#4B5563' }}>{track.artist}</p>
                    </div>
                    <span className="text-xs flex-shrink-0" style={{ color: '#4B5563' }}>{track.duration}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Spotify actions */}
            <div className="space-y-2">
              <button
                className="w-full flex items-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors hover:opacity-90"
                style={{ background: '#1ED760', color: '#000' }}
                onClick={() => addToPlaylist(currentTrack.title)}
              >
                <Download size={15} />
                Add to Spotify
              </button>
              <button
                className="w-full flex items-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors"
                style={{ background: 'rgba(255,255,255,0.04)', color: '#9CA3AF', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <Mic2 size={15} />
                See Lyrics
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* ── Bottom Player ── */}
      <div
        className="flex-shrink-0 flex items-center gap-6 px-6 py-3"
        style={{
          height: 78,
          background: 'rgba(12,12,20,0.95)',
          backdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Track info */}
        <div className="flex items-center gap-3 min-w-0" style={{ width: 220, flexShrink: 0 }}>
          <div className="relative flex-shrink-0">
            <TrackCover src={currentTrack.cover} alt={currentTrack.title} size={44} />
            {isPlaying && (
              <div
                className="absolute -inset-1 rounded-xl"
                style={{ border: '1px solid rgba(139,92,246,0.4)', boxShadow: '0 0 12px rgba(139,92,246,0.3)' }}
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: '#F4F4FF' }}>{currentTrack.title}</p>
            <p className="text-xs truncate" style={{ color: '#6B7280' }}>{currentTrack.artist}</p>
          </div>
          <button
            className="flex-shrink-0 ml-1 transition-colors"
            style={{ color: liked.has(currentTrack.id) ? '#EC4899' : '#4B5563' }}
            onClick={() => toggleLike(currentTrack.id)}
          >
            <Heart size={16} fill={liked.has(currentTrack.id) ? '#EC4899' : 'none'} />
          </button>
        </div>

        {/* Controls */}
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="flex items-center gap-5">
            <button
              className="transition-colors hover:text-white"
              style={{ color: shuffle ? '#A78BFA' : '#6B7280' }}
              onClick={() => setShuffle(p => !p)}
            >
              <Shuffle size={17} />
            </button>
            <button className="hover:text-white transition-colors" style={{ color: '#9CA3AF' }} onClick={skipPrev}>
              <SkipBack size={20} />
            </button>
            <button
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-105"
              style={{ background: '#8B5CF6', boxShadow: isPlaying ? '0 0 20px rgba(139,92,246,0.5)' : 'none' }}
              onClick={() => setIsPlaying(p => !p)}
            >
              {isPlaying ? <Pause size={18} color="#fff" /> : <Play size={18} color="#fff" />}
            </button>
            <button className="hover:text-white transition-colors" style={{ color: '#9CA3AF' }} onClick={skipNext}>
              <SkipForward size={20} />
            </button>
            <button
              className="transition-colors hover:text-white"
              style={{ color: repeat ? '#A78BFA' : '#6B7280' }}
              onClick={() => setRepeat(p => !p)}
            >
              <Repeat size={17} />
            </button>
          </div>
          <div className="flex items-center gap-3 w-full max-w-md">
            <span className="text-xs tabular-nums" style={{ color: '#4B5563', width: 32, textAlign: 'right' }}>
              {fmtSec(progressSec)}
            </span>
            <div className="flex-1 relative">
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={e => setProgress(Number(e.target.value))}
                className="progress-bar w-full"
                style={{
                  background: `linear-gradient(to right, #8B5CF6 ${progress}%, rgba(255,255,255,0.15) ${progress}%)`,
                }}
              />
            </div>
            <span className="text-xs tabular-nums" style={{ color: '#4B5563', width: 32 }}>
              {currentTrack.duration}
            </span>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3" style={{ width: 220, justifyContent: 'flex-end', flexShrink: 0 }}>
          {!showQueue && (
            <button
              className="text-xs px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors"
              style={{ color: '#6B7280', border: '1px solid rgba(255,255,255,0.07)' }}
              onClick={() => setShowQueue(true)}
            >
              Queue
            </button>
          )}
          <Volume2 size={17} color="#6B7280" />
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={e => setVolume(Number(e.target.value))}
            className="progress-bar"
            style={{
              width: 80,
              background: `linear-gradient(to right, #8B5CF6 ${volume}%, rgba(255,255,255,0.15) ${volume}%)`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
