// Everything the client may need to change lives here.
export const SITE = {
  name: 'Sewa Insurance & Financial Solutions',
  url: 'https://sewainsurance.com',
  previewUrl: 'https://kumeshcts-coder.github.io/sewa-insurance',
  phone: '646-243-0077',
  tel: 'tel:+16462430077',
  email: 'preet@sewainsurance.com',
  location: 'Princeton, New Jersey',
  whatsapp: 'https://wa.me/16462430077',
  calendly: 'https://calendly.com/preet-sewainsurance/30min',
  ceo: 'Gurpreet Singh',
  // Where quote requests are POSTed as JSON (CRM webhook or form-to-email service).
  // While this is empty the site runs in preview mode: forms validate but nothing is sent.
  formEndpoint: '',
}

export const bookingUrl = (topic = 'general') =>
  `${SITE.calendly}?utm_source=website&utm_medium=booking_button&utm_campaign=${topic}`

export const whatsappUrl = (text = 'Hello Sewa Insurance, I would like some help with coverage.') =>
  `${SITE.whatsapp}?text=${encodeURIComponent(text)}`
