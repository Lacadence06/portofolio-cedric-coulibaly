import styles from './Skills.module.css'

const categories = [
  {
    title: 'Frontend',
    skills: ['Angular', 'React.js', 'Next.js', 'React Native', 'TypeScript', 'JavaScript', 'HTML / CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST API', 'JWT', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'IA & Automatisation',
    skills: ['n8n', 'Webhooks', 'LLM Integration', 'Workflows IA'],
  },
  {
    title: 'Outils & DevOps',
    skills: ['Docker', 'Git / GitHub', 'Vercel', 'Linux', 'VS Code', 'Postman'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={`${styles.label} reveal`}>Competences</p>
          <h2 className={`${styles.heading} reveal`}>Stack technique</h2>
          <p className={`${styles.sub} reveal`}>
            Les technologies que j'utilise au quotidien pour construire des produits fiables.
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map(cat => (
            <div key={cat.title} className={`${styles.card} reveal`}>
              <h3 className={styles.catTitle}>{cat.title}</h3>
              <div className={styles.tags}>
                {cat.skills.map(s => (
                  <span key={s} className={styles.tag}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
