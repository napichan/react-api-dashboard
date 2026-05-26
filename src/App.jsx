// src/App.jsx
import { useState } from 'react'
import PokemonTab from './components/PokemonTab'
import RickMortyTab from './components/RickMortyTab'
import MealTab from './components/MealTab'
import styles from './App.module.css'

const TABS = [
  { id: 'pokemon',  label: 'Pokémon',      emoji: '🔴', desc: 'PokéAPI v2' },
  { id: 'rick',     label: 'Rick & Morty', emoji: '👽', desc: 'rickandmortyapi.com' },
  { id: 'meal',     label: 'MealDB',       emoji: '🍲', desc: 'themealdb.com' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('pokemon')

  return (
    <div className={styles.app}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <h1 className={styles.title}>
              <span className={styles.titleAccent}>API</span> Dashboard
            </h1>
            <p className={styles.subtitle}>
              Tugas Mandiri PjBL — Integrasi API React
            </p>
          </div>
          <div className={styles.apiCount}>
            <span className={styles.apiBadge}>3 API</span>
            <span className={styles.apiLabel}>Terintegrasi</span>
          </div>
        </div>

        {/* Tab navigation */}
        <nav className={styles.tabs}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className={styles.tabEmoji}>{tab.emoji}</span>
              <span className={styles.tabLabel}>{tab.label}</span>
              <span className={styles.tabDesc}>{tab.desc}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Main content */}
      <main className={styles.main}>
        <div className={styles.container}>
          {activeTab === 'pokemon' && <PokemonTab />}
          {activeTab === 'rick'    && <RickMortyTab />}
          {activeTab === 'meal'    && <MealTab />}
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <span>Dibuat dengan React + Vite</span>
        <span>·</span>
        <span>CSS Modules</span>
        <span>·</span>
        <span>Public API Integration</span>
      </footer>
    </div>
  )
}
