import { useLang } from '../../i18n/context'
import { useEffect, useRef } from 'react'
import { orderLink } from '../../content/site'
import { orderMessage } from '../../content/order'
import type { Product } from '../../content/site'
import { lockScroll, unlockScroll } from '../../animations/scroll'
import { Button } from './Button'
import { Picture } from './Picture'
import styles from './ProductDialog.module.css'

export function ProductDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { t } = useLang()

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
              {t({ id: 'Tutup', en: 'Close' })} ×
            </button>
            <p className={styles.status}>{t({ id: 'PRODUK KONSEP — MENUNGGU KONFIRMASI OWNER', en: 'CONCEPT PRODUCT — TO BE CONFIRMED BY OWNER' })}</p>
            <h3 id="product-dialog-title" className={styles.name}>
              {product.name}
            </h3>
            <p>{t(product.description)}</p>
            <dl className={styles.facts}>
              <dt>{t({ id: 'Jenis', en: 'Variety' })}</dt>
              <dd>{t(product.variety)}</dd>
              <dt>{t({ id: 'Ukuran', en: 'Size' })}</dt>
              <dd>{t(product.weight)}</dd>
              <dt>{t({ id: 'Harga', en: 'Price' })}</dt>
              <dd>{t({ id: 'Menunggu konfirmasi', en: 'To be confirmed' })}</dd>
            </dl>
            <div className={styles.actions}>
              <Button href={orderLink(t(orderMessage(product)))} arrow="↗" variant="solid">
                {t({ id: 'Pesan via WhatsApp', en: 'Order via WhatsApp' })}
              </Button>
              {product.url && (
                <Button href={product.url} arrow="↗">
                  Shopee
                </Button>
              )}
              <p className={styles.soon}>{t({ id: 'Demo: pesan ini masuk ke pembuat konsep, bukan ke kebun.', en: 'Demo: this message goes to the concept maker, not the farm.' })}</p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
