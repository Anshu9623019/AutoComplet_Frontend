import styles from './HistoryChips.module.css'

export default function HistoryChips({ history, onSelect }) {
  if (!history.length) return null

  return (
    <div className={styles.wrap}>
      <span className={styles.label}>Recent</span>
      <div className={styles.chips}>
        {history.map(word => (
          <button
            key={word}
            className={styles.chip}
            onClick={() => onSelect(word)}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  )
}
