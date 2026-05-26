// src/components/LoadingSpinner.jsx
import styles from './LoadingSpinner.module.css'

export default function LoadingSpinner({ message = 'Memuat data...' }) {
  return (
    <div className={styles.container}>
      <div className={styles.spinner} />
      <p className={styles.message}>{message}</p>
    </div>
  )
}
