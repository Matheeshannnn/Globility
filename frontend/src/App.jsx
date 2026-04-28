import { useState, useCallback } from 'react'
import GlobeCanvas from './components/GlobeCanvas'
import NewsPanel from './components/NewsPanel'
import { getNearestCountry } from './utils/countries'
import styles from './App.module.css'

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState(null)

  const handleCountryClick = useCallback((coords) => {
    const country = getNearestCountry(coords.lat, coords.lon)
    if (country) setSelectedCountry(country)
  }, [])

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoText}>Globility</span>
          <span className={styles.logoDot} />
        </div>
        <div className={styles.hint}>
          {selectedCountry ? (
            <span>Viewing <strong>{selectedCountry.name}</strong></span>
          ) : (
            <span>Click anywhere on the globe to explore</span>
          )}
        </div>
      </header>

      <div className={styles.globe}>
        <GlobeCanvas onCountryClick={handleCountryClick} />
      </div>

      {selectedCountry && (
        <NewsPanel
          country={selectedCountry}
          onClose={() => setSelectedCountry(null)}
        />
      )}

      {!selectedCountry && (
        <div className={styles.instructions}>
          <div className={styles.instructionItem}>
            <span className={styles.instructionIcon}>🌍</span>
            <span>Drag to rotate</span>
          </div>
          <div className={styles.instructionItem}>
            <span className={styles.instructionIcon}>👆</span>
            <span>Click a region for news</span>
          </div>
          <div className={styles.instructionItem}>
            <span className={styles.instructionIcon}>✍️</span>
            <span>Submit your own reports</span>
          </div>
        </div>
      )}
    </div>
  )
}
