import { sections, testimonials } from '../../content/site'
import { SectionIntro } from '../ui/SectionIntro'
import styles from './Testimonials.module.css'

export function Testimonials() {
  return (
    <section id={sections.testimonials} className={styles.section} aria-labelledby="testimonials-title" data-section>
      <div className="container">
        <SectionIntro
          label="06 / TESTIMONIALS"
          id="testimonials-title"
          first="Notes From"
          second="the Cup."
          text="This space is reserved for real words from real customers. The cards below are placeholders, not reviews."
        />
        <ul className={styles.cards} data-stagger>
          {testimonials.map(({ customer, focus, quote }) => (
            <li key={customer} className={styles.card} data-stagger-item>
              <p className={styles.tag}>PLACEHOLDER · {focus}</p>
              <blockquote className={styles.quote}>{quote}</blockquote>
              <p className={styles.name}>{customer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
