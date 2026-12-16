// Calculator maths, kept free of React. Every result is an educational estimate.
import { money } from '../lib.js'

const $ = (key, label, min, max, step, value) => ({ key, label, min, max, step, value, unit: 'money' })
const n = (key, label, min, max, step, value, unit = '') => ({ key, label, min, max, step, value, unit })

const yearCost = (premium, deductible, max, care) =>
  premium * 12 + Math.min(max, care <= deductible ? care : deductible + (care - deductible) * 0.2)

export const CALCULATORS = {
  life: {
    title: 'How much coverage would your family need?',
    fields: [$('income', 'Your yearly income', 0, 300000, 5000, 85000), n('years', 'Years to replace it', 1, 30, 1, 10, 'years'), $('debts', 'Mortgage and other debts', 0, 1000000, 10000, 280000), $('education', 'Children’s education', 0, 400000, 10000, 80000), $('have', 'Savings and existing coverage', 0, 1000000, 10000, 120000)],
    run: (v) => {
      const total = v.income * v.years + v.debts + v.education
      return { label: 'Estimated coverage gap', value: money(Math.max(0, total - v.have)), bars: [['Income to replace', v.income * v.years], ['Debts', v.debts], ['Education', v.education], ['Already in place', v.have]] }
    },
    note: 'A simple sum. It leaves out inflation, taxes, Social Security survivor benefits and investment growth.',
  },
  health: {
    title: 'Which plan costs less over a whole year?',
    fields: [$('care', 'Medical care you expect to use', 0, 60000, 500, 3000), $('premA', 'Plan A monthly premium', 0, 2000, 10, 380), $('dedA', 'Plan A deductible', 0, 10000, 250, 6500), $('maxA', 'Plan A out-of-pocket maximum', 1000, 12000, 250, 9000), $('premB', 'Plan B monthly premium', 0, 2000, 10, 560), $('dedB', 'Plan B deductible', 0, 10000, 250, 1500), $('maxB', 'Plan B out-of-pocket maximum', 1000, 12000, 250, 6000)],
    run: (v) => {
      const a = yearCost(v.premA, Math.min(v.dedA, v.maxA), v.maxA, v.care), b = yearCost(v.premB, Math.min(v.dedB, v.maxB), v.maxB, v.care)
      return { label: a === b ? 'Both plans cost the same' : `Plan ${a < b ? 'A' : 'B'} costs less by`, value: money(Math.abs(a - b)), bars: [['Plan A, whole year', a], ['Plan B, whole year', b], ['Plan A, worst year', v.premA * 12 + v.maxA], ['Plan B, worst year', v.premB * 12 + v.maxB]] }
    },
    note: 'Assumes 20% coinsurance after the deductible, in-network care, and no marketplace savings. Replace the sample figures with those from your plan documents.',
  },
  disability: {
    title: 'Could you pay the bills without a paycheck?',
    fields: [$('income', 'Monthly income before tax', 0, 30000, 250, 6500), $('bills', 'Monthly household bills', 0, 20000, 250, 4800), $('other', 'Other household income', 0, 20000, 250, 1500), n('cover', 'Income replaced by work coverage', 0, 80, 5, 0, '%'), $('savings', 'Emergency savings', 0, 200000, 1000, 12000)],
    run: (v) => {
      const benefit = v.income * v.cover / 100, gap = Math.max(0, v.bills - v.other - benefit)
      return { label: 'Monthly shortfall', value: money(gap), detail: gap ? `Your savings would cover it for about ${(v.savings / gap).toFixed(1)} months.` : 'Your other income and coverage meet these bills.', bars: [['Monthly bills', v.bills], ['Other income', v.other], ['Work coverage', benefit]] }
    },
    note: 'Does not include state or Social Security disability benefits, or taxes on benefits.',
  },
  ltc: {
    title: 'What might care cost by the time you need it?',
    fields: [$('now', 'Monthly cost of care today', 1000, 20000, 250, 7000), n('wait', 'Years until care is needed', 0, 40, 1, 20, 'years'), n('length', 'Years of care', 1, 10, 1, 3, 'years'), n('rise', 'Yearly price increase', 0, 8, 0.5, 3, '%')],
    run: (v) => {
      const month = v.now * (1 + v.rise / 100) ** v.wait
      let total = 0
      for (let y = 0; y < v.length; y++) total += v.now * 12 * (1 + v.rise / 100) ** (v.wait + y)
      return { label: 'Estimated total cost of care', value: money(total), detail: `That begins at about ${money(month)} a month.`, bars: [['At today’s prices', v.now * 12 * v.length], ['At future prices', total]] }
    },
    note: 'The starting cost is a sample figure. Costs vary widely by county and type of care, so enter a local quote if you have one.',
  },
  annuities: {
    title: 'What difference can tax deferral make?',
    fields: [$('start', 'Amount set aside', 5000, 1000000, 5000, 100000), n('rate', 'Yearly interest rate', 0, 8, 0.25, 4, '%'), n('years', 'Years', 1, 30, 1, 15, 'years'), n('tax', 'Your tax rate', 0, 45, 1, 24, '%')],
    run: (v) => {
      const deferred = v.start * (1 + v.rate / 100) ** v.years
      const taxed = v.start * (1 + v.rate / 100 * (1 - v.tax / 100)) ** v.years
      const after = deferred - (deferred - v.start) * v.tax / 100
      return { label: 'Value before tax, if deferred', value: money(deferred), detail: `After paying tax on the growth at the end: ${money(after)}.`, bars: [['Deferred, after tax at the end', after], ['Taxed every year', taxed], ['Amount set aside', v.start]] }
    },
    note: 'Assumes one steady rate and no fees, riders, withdrawals or surrender charges. It does not show any actual product and is not a guarantee.',
  },
  retirement: {
    title: 'Is there a gap in your retirement income?',
    fields: [n('age', 'Your age', 25, 75, 1, 48, ''), n('retire', 'Age you want to retire', 50, 80, 1, 66, ''), $('saved', 'Saved so far', 0, 2000000, 10000, 180000), $('add', 'Added each month', 0, 5000, 50, 900), $('need', 'Monthly income you want', 1000, 20000, 250, 6000), $('other', 'Social Security and pension', 0, 10000, 100, 2800)],
    run: (v) => {
      const months = Math.max(0, v.retire - v.age) * 12, r = 0.05 / 12
      const pot = v.saved * (1 + r) ** months + v.add * (((1 + r) ** months - 1) / r)
      const draw = pot * 0.04 / 12, gap = v.need - v.other - draw
      return { label: gap > 0 ? 'Monthly gap to plan for' : 'Monthly surplus', value: money(Math.abs(gap)), detail: `Savings could reach about ${money(pot)} by age ${Math.max(v.age, v.retire)}.`, bars: [['Income you want', v.need], ['Social Security and pension', v.other], ['From savings', draw]] }
    },
    note: 'Assumes 5% yearly growth and withdrawing 4% a year. It leaves out inflation and taxes. Actual results will differ.',
  },
}

// Medicare Initial Enrollment Period: three months before the month of turning 65, through three months after.
// A birthday on the 1st moves the whole window one month earlier.
export function medicareWindow(year, month, bornOnFirst) {
  const base = new Date(year + 65, month - 1 - (bornOnFirst ? 1 : 0), 1)
  const at = (offset) => new Date(base.getFullYear(), base.getMonth() + offset, 1)
  return { opens: at(-3), coverage: at(0), closes: new Date(base.getFullYear(), base.getMonth() + 4, 0) }
}
