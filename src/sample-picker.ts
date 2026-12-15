import { mailto } from './mailto'

const track = document.getElementById('sample-options')
const panel = document.getElementById('sample-request')
const pagination = document.getElementById('sample-pagination')
const subjectLabel = document.getElementById('sample-subject')
const message = document.querySelector<HTMLTextAreaElement>('#sample-message')
const email = document.querySelector<HTMLAnchorElement>('#open-sample-email')
const recipient = document.getElementById('sample-email')?.textContent?.trim()

if (track && panel && pagination && subjectLabel && message && email && recipient) {
  const cards = Array.from(track.querySelectorAll<HTMLAnchorElement>('.sample-card'))
  const slides = Array.from(track.querySelectorAll('li'))
  const dots = Array.from(pagination.querySelectorAll('button'))
  const drafts = cards.map(card => {
    const params = new URL(card.href).searchParams
    return {
      subject: params.get('subject') ?? '',
      body: (params.get('body') ?? '').replaceAll('\r\n', '\n'),
    }
  })
  let selected = -1

  const updatePagination = () => {
    const leftEdge = track.getBoundingClientRect().left
    let closest = 0
    let closestDistance = Infinity
    slides.forEach((slide, index) => {
      const distance = Math.abs(slide.getBoundingClientRect().left - leftEdge)
      if (distance < closestDistance) {
        closestDistance = distance
        closest = index
      }
    })
    dots.forEach((dot, index) => {
      const current = String(index === closest)
      if (dot.getAttribute('aria-current') !== current) dot.setAttribute('aria-current', current)
    })
  }

  cards.forEach((card, index) => {
    card.setAttribute('role', 'button')
    card.setAttribute('aria-pressed', 'false')
    card.setAttribute('aria-controls', panel.id)
    card.addEventListener('keydown', event => {
      if (event.key === ' ') {
        event.preventDefault()
        if (!event.repeat) card.click()
      }
    })
    card.addEventListener('click', event => {
      event.preventDefault()
      if (selected === index) return
      if (selected >= 0) cards[selected].setAttribute('aria-pressed', 'false')
      selected = index
      card.setAttribute('aria-pressed', 'true')
      track.dataset.hasSelection = ''
      subjectLabel.textContent = drafts[index].subject
      message.value = drafts[index].body
      message.dispatchEvent(new Event('input'))
      panel.hidden = false
    })
  })

  message.addEventListener('input', () => {
    if (selected < 0) return
    const draft = drafts[selected]
    draft.body = message.value
    email.href = mailto(recipient, draft.subject, draft.body)
  })

  dots.forEach((dot, index) => dot.addEventListener('click', () => {
    const inset = Number.parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0
    const delta = slides[index].getBoundingClientRect().left - track.getBoundingClientRect().left
    track.scrollTo({ left: track.scrollLeft + delta - inset })
  }))
  pagination.hidden = false
  updatePagination()
  track.addEventListener('scroll', updatePagination, { passive: true })
  window.addEventListener('resize', updatePagination)
}
