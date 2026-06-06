import { Code2, Smartphone, Bot, GitBranch } from 'lucide-react'
import styles from './About.module.css'

const pillars = [
  { icon: Code2, label: 'Web', desc: 'Applications web performantes et accessibles' },
  { icon: Smartphone, label: 'Mobile', desc: 'Apps mobiles et hybrides avec React Native' },
  { icon: Bot, label: 'IA & Automatisation', desc: 'Workflows intelligents avec n8n et LLM' },
  { icon: GitBranch, label: 'DevOps', desc: 'Docker, Git, CI/CD et déploiement cloud' },
]

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left}>
            <p className={`${styles.label} reveal`}>A propos</p>
            <h2 className={`${styles.heading} reveal`}>
              Transformer des idées<br />
              en <em>produits concrets</em>
            </h2>
            <p className={`${styles.text} reveal`}>
              Développeur fullstack avec 3 ans d'expérience, j'interviens sur l'ensemble de la chaîne de développement —
              de la conception de l'interface à la mise en production. Mon approche combine rigueur technique,
              sens du détail UX et pragmatisme métier.
            </p>
            <p className={`${styles.text} reveal`}>
              J'ai eu l'opportunité de travailler en entreprise (Orange CI, Soutara Group)
              et sur des projets variés qui m'ont permis de maîtriser des stacks modernes tout en gardant
              une vision orientée résultat.
            </p>
            <div className={`${styles.stat} reveal`}>
              <div>
                <strong>3+</strong>
                <span>Années d'expérience</span>
              </div>
              <div>
                <strong>3</strong>
                <span>Projets majeurs</span>
              </div>
              <div>
                <strong>2</strong>
                <span>Entreprises</span>
              </div>
            </div>
          </div>

          <div className={styles.right}>
            {pillars.map(({ icon: Icon, label, desc }) => (
              <div key={label} className={`${styles.pillar} reveal`}>
                <div className={styles.pillarIcon}>
                  <Icon size={20} />
                </div>
                <div>
                  <strong>{label}</strong>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
