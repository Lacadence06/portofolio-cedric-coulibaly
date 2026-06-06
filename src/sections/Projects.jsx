import { ExternalLink, Github } from 'lucide-react'
import styles from './Projects.module.css'

const projects = [
  {
    number: '01',
    title: 'Location de véhicules',
    description:
      'Plateforme complète de gestion de location de véhicules — catalogue, réservations, gestion des clients et tableau de bord administrateur.',
    stack: ['Angular', 'Express.js', 'Node.js', 'PostgreSQL'],
    github: null,
    live: null,
  },
  {
    number: '02',
    title: 'Gestion de pressing',
    description:
      'Solution multi-plateforme pour un pressing : application mobile pour les clients (commandes, suivi) et interface web pour les opérateurs (ordres, facturation).',
    stack: ['React Native', 'Next.js', 'Express.js', 'MongoDB'],
    github: null,
    live: null,
  },
  {
    number: '03',
    title: 'Gestion de stock — Quincaillerie',
    description:
      'Application de gestion de stock pour une grande quincaillerie : entrées/sorties, alertes de seuil, historique des mouvements et rapports d\'inventaire.',
    stack: ['React.js', 'Express.js', 'Node.js', 'PostgreSQL'],
    github: null,
    live: null,
  },
]

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={`${styles.label} reveal`}>Projets</p>
          <h2 className={`${styles.heading} reveal`}>Réalisations récentes</h2>
        </div>

        <div className={styles.list}>
          {projects.map((p) => (
            <div key={p.number} className={`${styles.item} reveal`}>
              <div className={styles.num}>{p.number}</div>
              <div className={styles.body}>
                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.desc}>{p.description}</p>
                <div className={styles.stack}>
                  {p.stack.map(t => <span key={t} className={styles.tech}>{t}</span>)}
                </div>
              </div>
              <div className={styles.links}>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github size={18} />
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label="Voir le projet">
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
