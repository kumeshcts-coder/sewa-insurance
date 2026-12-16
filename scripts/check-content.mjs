// Stops the production build while required legal details are missing.
import { missing } from '../src/data/pending.js'

const gaps = missing()
if (gaps.length) {
  console.error(`\nProduction build stopped. Add these to src/data/pending.js first:\n${gaps.map((g) => `  - ${g}`).join('\n')}\n\nFor the client preview, run: npm run build:preview\n`)
  process.exit(1)
}
