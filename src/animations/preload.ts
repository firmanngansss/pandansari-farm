/**
 * Foto dimuat dan di-decode sebelum masuk layar,
 * supaya pekerjaan berat itu tidak terjadi tepat saat halaman digulir.
 */
export function preloadPhotos() {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        const img = target as HTMLImageElement
        seen.unobserve(img)
        img.loading = 'eager'
        img.decode().catch(() => {})
      }
    },
    { rootMargin: '150% 0px' },
  )
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => seen.observe(img))
  return () => seen.disconnect()
}
