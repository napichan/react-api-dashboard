// src/components/ErrorMessage.jsx
import styles from './ErrorMessage.module.css'

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.container}>
      <span className={styles.icon}>⚠</span>
      <p className={styles.text}>{message}</p>
      {onRetry && (
        <button className={styles.retryBtn} onClick={onRetry}>
          Coba Lagi
        </button>
      )}
    </div>
  )
}
