export function mailto(address: string, subject?: string, body = '') {
  const recipient = encodeURIComponent(address).replace('%40', '@')
  if (!subject) return 'mailto:' + recipient
  const message = body.replace(/\r\n?|\n/g, '\r\n')
  const query = new URLSearchParams({ subject, body: message }).toString().replaceAll('+', '%20')
  return `mailto:${recipient}?${query}`
}
