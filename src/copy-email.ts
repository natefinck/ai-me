const clipboard = navigator.clipboard

if (clipboard?.writeText) {
  for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-copy-target]')) {
    const target = document.getElementById(button.dataset.copyTarget ?? '')
    const status = button.closest('[data-copy-group]')?.querySelector('[role="status"]')
    if (!target || !status) continue

    let reset: number | undefined
    let copyRequest = 0
    const clearFeedback = () => {
      window.clearTimeout(reset)
      delete button.dataset.copied
      status.textContent = ''
    }
    if (target instanceof HTMLTextAreaElement) target.addEventListener('input', () => {
      copyRequest++
      clearFeedback()
    })
    button.addEventListener('click', async () => {
      clearFeedback()
      const request = ++copyRequest
      const text = target instanceof HTMLTextAreaElement ? target.value : target.textContent?.trim()
      try {
        await clipboard.writeText(text ?? '')
        if (request !== copyRequest) return
        button.dataset.copied = ''
        status.textContent = target instanceof HTMLTextAreaElement ? 'Message copied.' : 'Email address copied.'
        reset = window.setTimeout(clearFeedback, 2200)
      } catch {
        if (request === copyRequest) status.textContent = 'Couldn’t copy automatically. You can select the text and copy it manually.'
      }
    })
    button.hidden = false
  }
}
