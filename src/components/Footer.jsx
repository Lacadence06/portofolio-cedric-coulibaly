import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.copy}>
          &copy; {year} Coulibaly Gninnan Cédric E.
        </span>
        <span className={styles.tagline}>
          Développeur Fullstack JS / TS — Abidjan, Côte d'Ivoire
        </span>
      </div>
    </footer>
  )
}
