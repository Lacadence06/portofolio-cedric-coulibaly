import { ArrowDown, Github, Mail, MessageCircle } from 'lucide-react'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.grain} />
        <div className={styles.circle1} />
        <div className={styles.circle2} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>Disponible pour de nouveaux projets</div>

        <h1 className={styles.name}>
          Coulibaly<br />
          <em>Gninnan Cédric</em>
        </h1>

        <p className={styles.title}>Développeur Fullstack JS / TS</p>

        <p className={styles.bio}>
          Je conçois et développe des applications web, mobiles et hybrides robustes —
          de l'interface jusqu'à l'infrastructure. Versioning rigoureux, architecture claire,
          et une appétence réelle pour l'automatisation et l'intégration IA dans les workflows métier.
        </p>

        <div className={styles.actions}>
          <a href="#projects" className={styles.btnPrimary}>
            Voir mes projets
          </a>
          <a href="#contact" className={styles.btnSecondary}>
            Travailler ensemble
          </a>
        </div>

        <div className={styles.socials}>
          <a href="https://github.com/Lacadence06" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="mailto:cedriccoulibaly13@gmail.com" aria-label="Email">
            <Mail size={20} />
          </a>
          <a href="https://wa.me/2250700139897" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <MessageCircle size={20} />
          </a>
        </div>
      </div>

      <a href="#about" className={styles.scroll} aria-label="Défiler">
        <ArrowDown size={18} />
      </a>
    </section>
  )
}
