export const origin = 'https://ai.natefinck.com'
export const name = 'Nate Finck'
export const siteName = 'Nate Finck AI Consulting'
export const url = (path: string) => new URL(path, origin).href

const configuredEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim()
if (configuredEmail && !/^[a-z\d.!$'*+_~-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(configuredEmail)) {
  throw new Error('VITE_CONTACT_EMAIL must contain a single public email address.')
}
export const contactEmail = configuredEmail || 'ai@natefinck.com'
export const allowAiTraining = import.meta.env.VITE_ALLOW_AI_TRAINING === 'true'
