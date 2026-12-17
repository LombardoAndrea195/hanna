import { contact } from './content.js'

const esc = (s) => String(s).replace(/([\\,;])/g, '\\$1')

export function buildVCard() {
  const site = window.location.href.split('#')[0]
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(contact.lastName)};${esc(contact.firstName)};;;`,
    `FN:${esc(contact.name)}`,
    `ORG:${esc(contact.org)}`,
    `TITLE:${esc(contact.title)}`,
    `TEL;TYPE=CELL:${contact.phoneHref.replace('tel:', '')}`,
    `EMAIL;TYPE=INTERNET:${contact.email}`,
    `ADR;TYPE=WORK:;;;${esc(contact.city)};;;${esc(contact.country)}`,
    `URL:${contact.linkedin}`,
    `URL:${site}`,
    'END:VCARD',
  ].join('\r\n')
}

export function downloadVCard() {
  const blob = new Blob([buildVCard()], { type: 'text/vcard;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Hanna-Siamashka.vcf'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
