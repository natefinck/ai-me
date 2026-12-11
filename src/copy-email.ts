const copyButton = document.querySelector<HTMLButtonElement>('#copy-email')
const address = document.querySelector('#contact-email')?.textContent?.trim()
const copyStatus = document.querySelector('#copy-status')

if (copyButton && address && copyStatus && navigator.clipboard?.writeText) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address)
      copyStatus.textContent = 'Email address copied.'
    } catch {
      copyStatus.textContent = 'Couldn’t copy the email address. You can select and copy it manually.'
    }
  })
  copyButton.hidden = false
}
