import { useEffect, useRef } from 'react'
import { externalLinks, sections } from '../../content/site'
import type { Product } from '../../content/site'
import { lockScroll, scrollToSection, unlockScroll } from '../../animations/scroll'
import { Button } from './Button'
import { Picture } from './Picture'
import styles from './ProductDialog.module.css'

export function ProductDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !product) return
    dialog.showModal()
    lockScroll()
    return () => {
      dialog.close()
      unlockScroll()
    }
  }, [product])

  const visit = () => {
    onClose()
    setTimeout(() => scrollToSection(sections.visit), 0)
  }

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="product-dialog-title"
      onCancel={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      data-lenis-prevent
    >
      {product && (
        <div className={styles.body}>
          <Picture photo={product.photo} sizes="(max-width: 767px) 90vw, 360px" className={styles.image} />
          <div className={styles.copy}>
            <button type="button" className={styles.close} onClick={onClose} autoFocus>
              Close ×
            </button>
            <p className={styles.status}>CONCEPT PRODUCT — TO BE CONFIRMED BY OWNER</p>
            <h3 id="product-dialog-title" className={styles.name}>
              {product.name}
            </h3>
            <p>{product.description}</p>
            <dl className={styles.facts}>
              <dt>Variety</dt>
              <dd>{product.variety}</dd>
              <dt>Size</dt>
              <dd>{product.weight}</dd>
              <dt>Price</dt>
              <dd>To be confirmed</dd>
            </dl>
            <div className={styles.actions}>
              {product.url || externalLinks.whatsapp ? (
                <Button href={product.url || externalLinks.whatsapp} arrow="↗" variant="solid">
                  Buy this coffee
                </Button>
              ) : (
                <>
                  <p className={styles.soon}>Online ordering is not available yet.</p>
                  <button type="button" className={styles.visit} onClick={visit}>
                    Visit us / Contact
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
