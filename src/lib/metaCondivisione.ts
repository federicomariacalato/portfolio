interface MetaTag {
  tag: 'meta' | 'link'
  attrs: Record<string, string>
  injectTo: 'head'
}

export function metaCondivisione(urlSito: string): MetaTag[] {
  const radice = urlSito.replace(/\/+$/, '')
  const immagine = `${radice}/og-image.png`
  const tag: MetaTag[] = [
    { tag: 'meta', attrs: { property: 'og:image', content: immagine }, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'twitter:image', content: immagine }, injectTo: 'head' },
  ]
  if (!radice) return tag
  return [
    ...tag,
    { tag: 'meta', attrs: { property: 'og:url', content: `${radice}/` }, injectTo: 'head' },
    { tag: 'link', attrs: { rel: 'canonical', href: `${radice}/` }, injectTo: 'head' },
  ]
}
