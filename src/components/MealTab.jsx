// src/components/MealTab.jsx
// Endpoint 1: https://www.themealdb.com/api/json/v1/1/categories.php  (ambil daftar kategori)
// Endpoint 2: https://www.themealdb.com/api/json/v1/1/filter.php?c=   (filter per kategori)
// Endpoint 3: https://www.themealdb.com/api/json/v1/1/search.php?s=   (search by name)
// Fitur: search, filter kategori, detail resep
import { useState, useEffect } from 'react'
import axios from 'axios'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'
import SearchBar from './SearchBar'
import styles from './MealTab.module.css'

function MealCard({ meal, onClick }) {
  return (
    <div className={styles.card} onClick={() => onClick(meal)}>
      <img src={meal.strMealThumb} alt={meal.strMeal} className={styles.cardImg} loading="lazy" />
      <div className={styles.cardBody}>
        <div className={styles.cardName}>{meal.strMeal}</div>
        {meal.strCategory && <div className={styles.cardCat}>{meal.strCategory}</div>}
        {meal.strArea && <div className={styles.cardArea}>🌍 {meal.strArea}</div>}
      </div>
      <div className={styles.cardOverlay}>Lihat Resep →</div>
    </div>
  )
}

function MealDetail({ meal, onBack }) {
  const [detail, setDetail] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`)
      .then(r => { setDetail(r.data.meals[0]); setLoading(false) })
      .catch(() => setLoading(false))
  }, [meal.idMeal])

  if (loading) return <LoadingSpinner message="Memuat detail resep..." />

  const d = detail || meal

  // Ambil bahan-bahan
  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const ing = d[`strIngredient${i}`]
    const measure = d[`strMeasure${i}`]
    if (ing && ing.trim()) ingredients.push({ ingredient: ing, measure: measure || '' })
  }

  return (
    <div className={styles.detail}>
      <button className={styles.backBtn} onClick={onBack}>← Kembali ke Resep</button>
      <div className={styles.detailCard}>
        <div className={styles.detailHeader}>
          <img src={d.strMealThumb} alt={d.strMeal} className={styles.detailImg} />
          <div>
            <h2 className={styles.detailName}>{d.strMeal}</h2>
            <div className={styles.detailTags}>
              {d.strCategory && <span className={styles.tag}>{d.strCategory}</span>}
              {d.strArea && <span className={styles.tag}>🌍 {d.strArea}</span>}
              {d.strTags && d.strTags.split(',').map(t => t.trim()).filter(Boolean).map(t => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
            {d.strYoutube && (
              <a href={d.strYoutube} target="_blank" rel="noreferrer" className={styles.ytBtn}>
                ▶ Tonton di YouTube
              </a>
            )}
          </div>
        </div>

        <div className={styles.detailBody}>
          {/* Bahan-bahan */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Bahan-bahan</h3>
            <div className={styles.ingGrid}>
              {ingredients.map((item, i) => (
                <div key={i} className={styles.ingItem}>
                  <img
                    src={`https://www.themealdb.com/images/ingredients/${encodeURIComponent(item.ingredient)}-Small.png`}
                    alt={item.ingredient}
                    className={styles.ingImg}
                    onError={e => { e.target.style.display = 'none' }}
                  />
                  <div>
                    <div className={styles.ingName}>{item.ingredient}</div>
                    <div className={styles.ingMeasure}>{item.measure}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Instruksi */}
          {d.strInstructions && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Cara Memasak</h3>
              <div className={styles.instructions}>
                {d.strInstructions.split('\n').filter(l => l.trim()).map((line, i) => (
                  <p key={i} className={styles.instrLine}>{line}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function MealTab() {
  const [meals, setMeals] = useState([])
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState('Seafood')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [searchMode, setSearchMode] = useState(false)
  const [detail, setDetail] = useState(null)

  // Ambil kategori
  useEffect(() => {
    axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then(r => setCategories(r.data.categories))
      .catch(() => {})
  }, [])

  // Ambil meal by kategori
  const fetchByCategory = async (cat) => {
    setLoading(true); setError(null); setSearchMode(false); setSearch('')
    try {
      const r = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(cat)}`)
      setMeals(r.data.meals || [])
    } catch { setError('Gagal memuat resep.') }
    setLoading(false)
  }

  // Search resep
  const handleSearch = async () => {
    if (!search.trim()) { fetchByCategory(category); return }
    setLoading(true); setError(null); setSearchMode(true)
    try {
      const r = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(search)}`)
      setMeals(r.data.meals || [])
    } catch { setError('Gagal mencari resep.') }
    setLoading(false)
  }

  const handleCategory = (cat) => { setCategory(cat); fetchByCategory(cat) }

  useEffect(() => { fetchByCategory('Seafood') }, [])

  if (detail) return <MealDetail meal={detail} onBack={() => setDetail(null)} />

  return (
    <div>
      {/* Search */}
      <div className={styles.controls}>
        <div className={styles.searchRow}>
          <SearchBar value={search} onChange={setSearch} placeholder="Cari nama resep..." />
          <button className={styles.searchBtn} onClick={handleSearch}>Cari</button>
        </div>

        {/* Filter Kategori */}
        {!searchMode && (
          <div className={styles.catScroll}>
            {categories.map(c => (
              <button key={c.idCategory}
                className={`${styles.catBtn} ${category === c.strCategory ? styles.catActive : ''}`}
                onClick={() => handleCategory(c.strCategory)}>
                <img src={c.strCategoryThumb} alt={c.strCategory} className={styles.catThumb} />
                {c.strCategory}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className={styles.info}>
        {searchMode ? `Hasil pencarian "${search}": ${meals.length} resep` : `Kategori: ${category} — ${meals.length} resep`}
      </div>

      {loading && <LoadingSpinner message="Memuat resep..." />}
      {error && <ErrorMessage message={error} onRetry={() => fetchByCategory(category)} />}

      {!loading && !error && (
        meals.length === 0
          ? <p className={styles.empty}>Tidak ada resep ditemukan.</p>
          : (
            <div className={styles.grid}>
              {meals.slice(0, 24).map(m => (
                <MealCard key={m.idMeal} meal={m} onClick={setDetail} />
              ))}
            </div>
          )
      )}
    </div>
  )
}
