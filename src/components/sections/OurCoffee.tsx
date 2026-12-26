import { products, sections } from '../../content/site'
import { ProductCard } from '../ui/ProductCard'
import { ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './Sections.module.css'

export function OurCoffee() {
  return (
    <section id={sections.coffee} className={styles.coffee} aria-labelledby="coffee-title" data-section>
      <div className="container">
        <div className={styles.chapter}>
          <div className={styles.chapterTitle}>
            <ChapterLabel>05 / OUR COFFEE</ChapterLabel>
            <SectionHeading id="coffee-title" first="From Our Farm" second="to Your Cup." className={styles.coffeeTitle} />
          </div>
          <p className={styles.chapterText}>
            The journey ends in the cup. Explore each coffee’s origin, how it was processed, and the work that brought
            it here.
          </p>
        </div>
        <ul className={styles.lineup} data-stagger>
          {products.map((product) => (
            <ProductCard key={product.number} {...product} />
          ))}
        </ul>
      </div>
    </section>
  )
}
