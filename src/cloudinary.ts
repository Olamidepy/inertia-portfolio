/**
 * Cloudinary setup.
 * 1. Put your cloud name below.
 * 2. Upload images to Cloudinary, then set `image` on a project in data.ts
 *    to the image's public ID (for example 'portfolio/spotlight-cover')
 *    or paste a full https://res.cloudinary.com/... link.
 */
export const CLOUDINARY_CLOUD = ''

export function img(src: string | undefined, width = 1600): string | undefined {
  if (!src) return undefined
  if (src.startsWith('http') && src.includes('res.cloudinary.com') && src.includes('/upload/')) {
    return src.replace('/upload/', `/upload/f_auto,q_auto,c_limit,w_${width}/`)
  }
  if (src.startsWith('http') || src.startsWith('/')) return src
  if (!CLOUDINARY_CLOUD) return undefined
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/image/upload/f_auto,q_auto,c_limit,w_${width}/${src}`
}

/** Short motion clips for project cards: a Cloudinary video public ID, or any .mp4/.webm link. */
export function video(src: string | undefined, width = 1200): string | undefined {
  if (!src) return undefined
  if (src.startsWith('http') && src.includes('res.cloudinary.com') && src.includes('/upload/')) {
    return src.replace('/upload/', `/upload/f_auto,q_auto,c_limit,w_${width}/`)
  }
  if (src.startsWith('http') || src.startsWith('/')) return src
  if (!CLOUDINARY_CLOUD) return undefined
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/video/upload/f_auto,q_auto,c_limit,w_${width}/${src}`
}
