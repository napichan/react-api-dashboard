# React API Dashboard — Tugas Mandiri PjBL

Aplikasi **React Mini Dashboard** yang terintegrasi dengan 3 API publik sebagai tugas mandiri mata kuliah Algoritma Pemrograman dan Struktur Data.

## 🔗 API yang Digunakan

| API | Endpoint | Fitur |
|-----|----------|-------|
| PokéAPI | `https://pokeapi.co/api/v2/pokemon` | Data Pokémon |
| PokéAPI Detail | `https://pokeapi.co/api/v2/pokemon/{id}` | Detail + stats Pokémon |
| PokéAPI Type | `https://pokeapi.co/api/v2/type/{type}` | Filter berdasarkan tipe |
| Rick & Morty API | `https://rickandmortyapi.com/api/character` | Karakter serial |
| The Meal DB | `https://www.themealdb.com/api/json/v1/1/categories.php` | Daftar kategori |
| The Meal DB | `https://www.themealdb.com/api/json/v1/1/filter.php?c=` | Filter per kategori |
| The Meal DB | `https://www.themealdb.com/api/json/v1/1/search.php?s=` | Search resep |
| The Meal DB | `https://www.themealdb.com/api/json/v1/1/lookup.php?i=` | Detail resep + bahan |

## ✅ Ketentuan Tugas

| No | Ketentuan | Status |
|----|-----------|--------|
| 1 | Mengambil data minimal 2 endpoint berbeda | ✅ (8 endpoint digunakan) |
| 2 | Menampilkan data dalam bentuk card/grid (bukan tabel) | ✅ |
| 3 | Memiliki fitur pencarian (search) | ✅ (semua tab) |
| 4 | Memiliki fitur filter (berdasarkan kategori) | ✅ (type, status, kategori) |
| 5 | Ada loading state dan error handling | ✅ |
| 6 | Responsif (mobile friendly) | ✅ |
| 7 | Menggunakan CSS Module | ✅ |

## 🚀 Cara Menjalankan

```bash
# Clone repository
git clone <repo-url>
cd react-api-dashboard

# Install dependencies
npm install

# Jalankan dev server
npm run dev

# Build untuk production
npm run build
```

## 📁 Struktur Proyek

```
react-api-dashboard/
├── src/
│   ├── components/
│   │   ├── PokemonTab.jsx       # Tab Pokémon (GET list + detail)
│   │   ├── PokemonTab.module.css
│   │   ├── RickMortyTab.jsx     # Tab Rick & Morty (GET + search + filter)
│   │   ├── RickMortyTab.module.css
│   │   ├── MealTab.jsx          # Tab MealDB (GET + search + kategori)
│   │   ├── MealTab.module.css
│   │   ├── LoadingSpinner.jsx   # Komponen loading
│   │   ├── LoadingSpinner.module.css
│   │   ├── ErrorMessage.jsx     # Komponen error + retry
│   │   ├── ErrorMessage.module.css
│   │   ├── SearchBar.jsx        # Komponen search input
│   │   └── SearchBar.module.css
│   ├── hooks/
│   │   └── useApi.js            # Custom hook untuk fetch API
│   ├── styles/
│   │   └── index.css            # Global styles
│   ├── App.jsx                  # Root component + tab navigation
│   ├── App.module.css
│   └── main.jsx                 # Entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🧠 Konsep yang Diterapkan

- **useState** — manajemen state data, loading, error, search, filter, pagination
- **useEffect** — fetch data saat komponen mount / dependency berubah
- **useCallback** — optimasi fungsi fetch agar tidak re-render berlebihan
- **Custom Hook (useApi)** — abstraksi logika fetch yang reusable
- **Conditional Rendering** — tampil berbeda saat loading / error / sukses
- **CSS Modules** — scoped styling per komponen
- **Axios** — HTTP client dengan error handling yang lebih baik dari fetch

## 📸 Screenshot

> (Tambahkan screenshot aplikasi di sini)

## 🔧 Teknologi

- React 18 + Vite
- Axios (HTTP client)
- CSS Modules (styling)
- Public APIs (tanpa API key)
