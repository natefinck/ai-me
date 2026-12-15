const retiredSections = [
  ['/services', '/#services'],
  ['/solutions', '/#case-studies'],
  ['/about', '/#about'],
] as const

export const redirects = new Map(retiredSections.flatMap(([path, target]) =>
  [path, path + '/', path + '/index.html'].map(alias => [alias, target] as const),
))
