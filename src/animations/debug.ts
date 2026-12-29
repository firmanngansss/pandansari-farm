/**
 * Untuk mencari penyebab gulir patah-patah langsung di perangkat:
 * ?tanpa=parallax, ?tanpa=animasi, ?tanpa=lenis (boleh digabung dengan koma).
 */
const off = new URLSearchParams(location.search).get('tanpa')?.split(',') ?? []

export const isOff = (effect: 'parallax' | 'animasi' | 'lenis') => off.includes(effect)

if (isOff('parallax')) document.documentElement.dataset.noParallax = ''
