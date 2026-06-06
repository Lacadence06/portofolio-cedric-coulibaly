import { Briefcase, GraduationCap } from 'lucide-react'
import styles from './Experience.module.css'

const experiences = [
  {
    type: 'work',
    role: 'Webmaster',
    org: 'Soutara Group',
    period: '2023 — 2025',
    desc: "Développement et maintenance des applications internes. Gestion de l'infrastructure web, intégrations tierces et amélioration continue des outils métier.",
  },
  {
    type: 'work',
    role: 'Développeur Frontend Junior',
    org: "Orange Côte d'Ivoire",
    period: '2022 — 2023',
    desc: "Développement d'interfaces utilisateur sur des projets internes. Participation aux sprints agiles, revues de code et travail en équipe pluridisciplinaire.",
  },
]

const formation = [
  {
    type: 'edu',
    role: 'Licence Professionnelle en Réseaux et génie logiciel',
    org: "Pigier Côte d'Ivoire",
    period: 'Validée',
    desc: "Formation en développement logiciel, bases de données, systèmes et réseaux. Diplôme validé avec spécialisation en développement d'applications.",
  },
   {
    type: 'edu',
    role: 'Software developer augmented by AI bootcamp',
    org: 'Gomycode',
    period: 'Validée',
    desc: 'Formation en développement logiciel et automatisations.'
  }
]

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <p className={`${styles.label} reveal`}>Expérience</p>
            <h2 className={`${styles.heading} reveal`}>Parcours professionnel</h2>
            <div className={styles.timeline}>
              {experiences.map((e, i) => (
                <div key={i} className={`${styles.entry} reveal`}>
                  <div className={styles.dot}>
                    <Briefcase size={14} />
                  </div>
                  <div className={styles.entryBody}>
                    <span className={styles.period}>{e.period}</span>
                    <strong className={styles.role}>{e.role}</strong>
                    <span className={styles.org}>{e.org}</span>
                    <p className={styles.desc}>{e.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className={`${styles.label} reveal`}>Formation</p>
            <h2 className={`${styles.heading} reveal`}>Education</h2>
            <div className={styles.timeline}>
              {formation.map((e, i) => (
                <div key={i} className={`${styles.entry} reveal`}>
                  <div className={`${styles.dot} ${styles.dotEdu}`}>
                    <GraduationCap size={14} />
                  </div>
                  <div className={styles.entryBody}>
                    <span className={styles.period}>{e.period}</span>
                    <strong className={styles.role}>{e.role}</strong>
                    <span className={styles.org}>{e.org}</span>
                    <p className={styles.desc}>{e.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
