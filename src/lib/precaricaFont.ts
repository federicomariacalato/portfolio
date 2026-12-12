const fontSubitoVisibili = [
  'anton-latin-400-normal',
  'inter-latin-500-normal',
  'jetbrains-mono-latin-400-normal',
  'jetbrains-mono-latin-500-normal',
]

export function precaricaFont(fileDellaBuild: string[]) {
  return fontSubitoVisibili.flatMap((nome) => {
    const file = fileDellaBuild.find((f) => f.includes(`${nome}-`) && f.endsWith('.woff2'))
    if (!file) return []
    return [
      {
        tag: 'link',
        attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' },
        injectTo: 'head' as const,
      },
    ]
  })
}
