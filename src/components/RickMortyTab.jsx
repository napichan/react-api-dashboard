// src/components/RickMortyTab.jsx
// Endpoint: https://rickandmortyapi.com/api/character
// Fitur: search by name, filter by status (alive/dead/unknown), pagination
import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'
import SearchBar from './SearchBar'
import styles from './RickMortyTab.module.css'

const STATUS_OPTS = ['all', 'alive', 'dead', 'unknown']
const SPECIES_OPTS = ['all', 'human', 'alien', 'humanoid', 'robot', 'animal', 'mythological creature']

const STATUS_COLOR = { alive: '#47ff8a', dead: '#ff4747', unknown: '#888' }

function CharCard({ char }) {
  return (
    <div className={styles.card}>
      <img src={char.image} alt={char.name} className={styles.cardImg} loading="lazy" />
      <div className={styles.cardBody}>
        <div className={styles.cardName}>{char.name}</div>
        <div className={styles.cardMeta}>
          <span className={styles.statusDot} style={{ background: STATUS_COLOR[char.status.toLowerCase()] || '#888' }} />
          <span className={styles.statusText}>{char.status} — {char.species}</span>
        </div>
        <div className={styles.cardLoc}>
          <span className={styles.locLabel}>Lokasi Terakhir</span>
          <span className={styles.locName}>{char.location.name}</span>
        </div>
        <div className={styles.cardEpisode}>
          Muncul di {char.episode.length} episode
        </div>
      </div>
    </div>
  )
}

export default function RickMortyTab() {
  const [chars, setChars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [species, setSpecies] = useState('all')

  const fetchChars = useCallback(async (p = 1, s = search, st = status, sp = species) => {
    setLoading(true); setError(null)
    try {
      let url = `https://rickandmortyapi.com/api/character?page=${p}`
      if (s) url += `&name=${encodeURIComponent(s)}`
      if (st !== 'all') url += `&status=${st}`
      if (sp !== 'all') url += `&species=${encodeURIComponent(sp)}`

      const r = await axios.get(url)
      setChars(r.data.results)
      setTotalPages(r.data.info.pages)
      setTotalCount(r.data.info.count)
    } catch (err) {
      if (err.response?.status === 404) {
        setChars([]); setTotalPages(1); setTotalCount(0)
      } else {
        setError('Gagal memuat data karakter.')
      }
    }
    setLoading(false)
  }, [search, status, species])

  useEffect(() => { fetchChars(1) }, []) // eslint-disable-line

  const handleSearch = () => { setPage(1); fetchChars(1, search, status, species) }
  const handleStatus = (s) => { setStatus(s); setPage(1); fetchChars(1, search, s, species) }
  const handleSpecies = (s) => { setSpecies(s); setPage(1); fetchChars(1, search, status, s) }
  const handlePage = (dir) => { const np = page + dir; setPage(np); fetchChars(np) }

  return (
    <div>
      {/* Search */}
      <div className={styles.controls}>
        <div className={styles.searchRow}>
          <SearchBar value={search} onChange={setSearch} placeholder="Cari nama karakter..." />
          <button className={styles.searchBtn} onClick={handleSearch}>Cari</button>
        </div>

        {/* Filter Status */}
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Status:</span>
          <div className={styles.filterRow}>
            {STATUS_OPTS.map(s => (
              <button key={s} className={`${styles.filterBtn} ${status === s ? styles.filterActive : ''}`}
                onClick={() => handleStatus(s)}
                style={status === s && s !== 'all' ? { borderColor: STATUS_COLOR[s], color: STATUS_COLOR[s], background: STATUS_COLOR[s] + '22' } : {}}>
                {s !== 'all' && <span className={styles.dot} style={{ background: STATUS_COLOR[s] }} />}
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Species */}
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Spesies:</span>
          <div className={styles.filterRow}>
            {SPECIES_OPTS.map(s => (
              <button key={s} className={`${styles.filterBtn} ${species === s ? styles.filterActive : ''}`}
                onClick={() => handleSpecies(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        {totalCount > 0 ? `${totalCount} karakter ditemukan` : 'Tidak ada hasil'}
      </div>

      {loading && <LoadingSpinner message="Memuat karakter..." />}
      {error && <ErrorMessage message={error} onRetry={() => fetchChars(page)} />}

      {!loading && !error && (
        <>
          {chars.length === 0
            ? <p className={styles.empty}>Tidak ada karakter yang cocok.</p>
            : (
              <div className={styles.grid}>
                {chars.map(c => <CharCard key={c.id} char={c} />)}
              </div>
            )
          }

          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button className={styles.pageBtn} onClick={() => handlePage(-1)} disabled={page <= 1}>← Prev</button>
              <span className={styles.pageInfo}>Hal. {page} / {totalPages}</span>
              <button className={styles.pageBtn} onClick={() => handlePage(1)} disabled={page >= totalPages}>Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
