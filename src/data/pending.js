// The one list of details Sewa Insurance still has to supply. Fill a value in and the site shows it everywhere.
// `npm run build` (the real site) stops while anything in REQUIRED is empty. `npm run build:preview` does not.
export const PENDING = {
  licenseNumber: '', // New Jersey producer license number
  medicareOrganizations: '', // how many organizations Sewa represents for Medicare, e.g. '8'
  medicareProducts: '', // how many Medicare products they offer in the service area
  terms: [], // terms and conditions, as [['Heading', ['Paragraph', 'Paragraph']], ...]
  ceoBio: '', // Gurpreet Singh's approved biography
  advisors: [], // { name, role, license, states, languages }. Cards appear once this is filled.
  reviews: [], // { quote, name }, only reviews the client has approved. The section appears once this is filled.
}

export const REQUIRED = {
  licenseNumber: 'New Jersey producer license number',
  medicareOrganizations: 'Medicare disclosure: number of organizations represented',
  medicareProducts: 'Medicare disclosure: number of products offered',
  terms: 'Terms and conditions text',
}

export const missing = () => Object.keys(REQUIRED).filter((key) => !PENDING[key].length).map((key) => REQUIRED[key])

// The required Medicare wording. It keeps its place on the page even while the two numbers are outstanding.
export const MEDICARE_DISCLAIMER = `We do not offer every plan available in your area. ${PENDING.medicareOrganizations && PENDING.medicareProducts
  ? `Currently we represent ${PENDING.medicareOrganizations} organizations which offer ${PENDING.medicareProducts} products in your area.`
  : 'Plan and organization counts will be added before launch.'} Please contact Medicare.gov, 1-800-MEDICARE, or your local State Health Insurance Program (SHIP) to get information on all of your options.`
