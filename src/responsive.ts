import sizes from './responsive.json'

type Entry = { w: number; v: [string, number][] }
const table = sizes as unknown as Record<string, Entry>

/**
 * Image props with smaller copies for phones. Desktop always gets the original file
 * (the "4000px" slot makes the browser pick the largest candidate); phones pick the
 * smallest copy that still covers the screen at its pixel density.
 * mobileVw: roughly how wide the image is on a phone, as a % of the screen.
 */
export function rs(src: string | undefined, mobileVw = 100) {
  if (!src) return { src }
  const e = table[src]
  if (!e) return { src }
  return {
    src,
    srcSet: [...e.v.map(([s, w]) => `${s} ${w}w`), `${src} ${e.w}w`].join(', '),
    sizes: `(max-width: 767px) ${mobileVw}vw, 4000px`,
  }
}

const phone = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

/** Videos with a lighter phone encode (name.m.mp4) use it on small screens. */
const phoneVideos = new Set(['/work/stackwise-screens.mp4'])
export function vs(src: string | undefined) {
  if (!src || !phone || !phoneVideos.has(src)) return src
  return src.replace(/\.mp4$/, '.m.mp4')
}
