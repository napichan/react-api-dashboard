// src/components/PokemonTab.jsx
// Endpoint 1: https://pokeapi.co/api/v2/pokemon  (list)
// Endpoint 2: https://pokeapi.co/api/v2/pokemon/{id} (detail)
import { useState, useEffect } from 'react'
import axios from 'axios'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'
import SearchBar from './SearchBar'
import styles from './PokemonTab.module.css'

const TYPE_COLOR = {
  fire:'#ff6b35', water:'#4da6ff', grass:'#5cb85c', electric:'#f0c030',
  psychic:'#f060b0', ice:'#7dd8ff', dragon:'#7038f8', dark:'#705848',
  fairy:'#ee99ac', normal:'#a8a878', fighting:'#c03028', flying:'#a890f0',
  poison:'#a040a0', ground:'#e0c068', rock:'#b8a038', bug:'#a8b820',
  ghost:'#705898', steel:'#b8b8d0',
}

const TYPES_LIST = ['all','fire','water','grass','electric','psychic','dragon','dark','fairy','normal','fighting','flying','poison','ground','rock','bug','ghost','steel','ice']

// Komponen kartu pokemon
function PokemonCard({ pokemon, onClick }) {
  const id = pokemon.url.split('/').filter(Boolean).pop()
  const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

  return (
    <div className={styles.card} onClick={() => onClick(id)}>
      <div className={styles.cardId}>#{String(id).padStart(3, '0')}</div>
      <img src={imgUrl} alt={pokemon.name} className={styles.cardImg} loading="lazy" />
      <div className={styles.cardName}>{pokemon.name}</div>
    </div>
  )
}

// Komponen detail pokemon
function PokemonDetail({ id, onBack }) {
  const [detail, setDetail] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then(r => { setDetail(r.data); setLoading(false) })
      .catch(() => { setError('Gagal memuat detail Pokemon.'); setLoading(false) })
  }, [id])

  if (loading) return <LoadingSpinner message="Memuat detail Pokemon..." />
  if (error) return <ErrorMessage message={error} onRetry={() => {}} />

  const d = detail
  const img = d.sprites.other['official-artwork'].front_default || d.sprites.front_default

  return (
    <div className={styles.detail}>
      <button className={styles.backBtn} onClick={onBack}>← Kembali</button>
      <div className={styles.detailCard}>
        <div className={styles.detailLeft}>
          <img src={img} alt={d.name} className={styles.detailImg} />
          <div className={styles.detailTypes}>
            {d.types.map(t => (
              <span key={t.type.name} className={styles.typeBadge}
                style={{ background: (TYPE_COLOR[t.type.name] || '#888') + '33', color: TYPE_COLOR[t.type.name] || '#888', border: `1px solid ${TYPE_COLOR[t.type.name] || '#888'}66` }}>
                {t.type.name}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.detailRight}>
          <h2 className={styles.detailName}>{d.name} <span className={styles.detailNum}>#{String(d.id).padStart(3,'0')}</span></h2>
          <div className={styles.detailMeta}>
            <span>📏 {(d.height / 10).toFixed(1)} m</span>
            <span>⚖️ {(d.weight / 10).toFixed(1)} kg</span>
            <span>⚡ Base EXP: {d.base_experience ?? '?'}</span>
          </div>
          <div className={styles.statsTitle}>Base Stats</div>
          {d.stats.map(s => (
            <div key={s.stat.name} className={styles.statRow}>
              <span className={styles.statLabel}>{s.stat.name.replace(/-/g,' ')}</span>
              <div className={styles.statTrack}>
                <div className={styles.statFill} style={{ width: `${Math.min(100, Math.round(s.base_stat / 2))}%` }} />
              </div>
              <span className={styles.statVal}>{s.base_stat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function PokemonTab() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [detailId, setDetailId] = useState(null)
  const [typePokemons, setTypePokemons] = useState([]) // hasil filter type
  const [typeLoading, setTypeLoading] = useState(false)

  const PER_PAGE = 20

  // Ambil list pokemon
  const fetchList = async (p = 0) => {
    setLoading(true); setError(null)
    try {
      const r = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${PER_PAGE}&offset=${p * PER_PAGE}`)
      setList(r.data.results)
      setTotal(r.data.count)
    } catch { setError('Gagal memuat daftar Pokemon.') }
    setLoading(false)
  }

  // Filter berdasarkan type
  const fetchByType = async (type) => {
    if (type === 'all') { setTypePokemons([]); return }
    setTypeLoading(true)
    try {
      const r = await axios.get(`https://pokeapi.co/api/v2/type/${type}`)
      setTypePokemons(r.data.pokemon.map(p => p.pokemon))
    } catch { setTypePokemons([]) }
    setTypeLoading(false)
  }

  useEffect(() => { fetchList(0) }, [])

  const handleTypeChange = (type) => {
    setTypeFilter(type); setPage(0); setSearch(''); fetchByType(type)
  }

  const handlePageChange = (dir) => {
    const np = page + dir; setPage(np); fetchList(np)
  }

  if (detailId) return <PokemonDetail id={detailId} onBack={() => setDetailId(null)} />

  // Data yang ditampilkan
  const sourceList = typeFilter !== 'all' ? typePokemons : list

  // Filter search
  const filtered = sourceList.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const totalPages = typeFilter !== 'all' ? 1 : Math.ceil(total / PER_PAGE)

  return (
    <div>
      {/* Search + Filter */}
      <div className={styles.controls}>
        <SearchBar value={search} onChange={setSearch} placeholder="Cari nama Pokemon..." />
        <div className={styles.filterRow}>
          {TYPES_LIST.map(t => (
            <button key={t} className={`${styles.filterBtn} ${typeFilter === t ? styles.filterActive : ''}`}
              onClick={() => handleTypeChange(t)}
              style={typeFilter === t && t !== 'all' ? { background: (TYPE_COLOR[t]||'#e8ff47') + '33', borderColor: TYPE_COLOR[t]||'#e8ff47', color: TYPE_COLOR[t]||'#e8ff47' } : {}}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        {typeFilter !== 'all' ? `Filter: ${typeFilter} — ${filtered.length} pokemon` : `Menampilkan ${filtered.length} dari ${total} Pokemon`}
      </div>

      {/* Content */}
      {(loading || typeLoading) && <LoadingSpinner message="Memuat Pokemon..." />}
      {error && <ErrorMessage message={error} onRetry={() => fetchList(page)} />}

      {!loading && !typeLoading && !error && (
        <>
          {filtered.length === 0
            ? <p className={styles.empty}>Tidak ada Pokemon ditemukan.</p>
            : (
              <div className={styles.grid}>
                {filtered.slice(0, typeFilter !== 'all' ? 40 : undefined).map(p => (
                  <PokemonCard key={p.name} pokemon={p} onClick={setDetailId} />
                ))}
              </div>
            )
          }

          {/* Pagination - hanya untuk mode all */}
          {typeFilter === 'all' && !search && (
            <div className={styles.pagination}>
              <button className={styles.pageBtn} onClick={() => handlePageChange(-1)} disabled={page === 0}>← Prev</button>
              <span className={styles.pageInfo}>Hal. {page + 1} / {totalPages}</span>
              <button className={styles.pageBtn} onClick={() => handlePageChange(1)} disabled={page >= totalPages - 1}>Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
