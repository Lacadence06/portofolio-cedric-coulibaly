import { Mail, MessageCircle, Github, ArrowUpRight } from 'lucide-react'
import styles from './Contact.module.css'

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: 'cedriccoulibaly13@gmail.com',
    href: 'mailto:cedriccoulibaly13@gmail.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+225 07 00 13 98 97',
    href: 'https://wa.me/2250700139897',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Lacadence06',
    href: 'https://github.com/Lacadence06',
  },
]

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <p className={`${styles.label} reveal`}>Contact</p>
            <h2 className={`${styles.heading} reveal`}>
              Discutons de<br /><em>votre projet</em>
            </h2>
            <p className={`${styles.text} reveal`}>
              Vous avez un projet en tête, une mission freelance, ou simplement envie d'échanger ?
              N'hésitez pas à me contacter via l'un de ces canaux.
            </p>
          </div>

          <div className={styles.right}>
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`${styles.card} reveal`}>
                <div className={styles.cardLeft}>
                  <div className={styles.iconWrap}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <span className={styles.cardLabel}>{label}</span>
                    <span className={styles.cardValue}>{value}</span>
                  </div>
                </div>
                <ArrowUpRight size={16} className={styles.arrow} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
