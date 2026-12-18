// Life stages, language greetings, general FAQs and the "Find My Insurance" questions.

export const LIFE_STAGES = [
  { id: 'young-professional', name: 'Young professional', line: 'Your income is your biggest asset, and good health makes coverage easier to get.', picks: [['health', 'Coverage of your own after a parent’s plan or a job change.'], ['life', 'Term life is usually least expensive now.'], ['disability', 'Protect decades of future earnings.']] },
  { id: 'newly-married', name: 'Newly married', line: 'Two people now share rent, debts and plans. Make sure one could carry on.', picks: [['life', 'Cover shared debts and replace income.'], ['health', 'Marriage opens a special enrollment period.'], ['wealth', 'Update beneficiaries and line up what you each own.']] },
  { id: 'growing-family', name: 'Growing family', line: 'More people depend on you than ever before. This is when gaps matter most.', picks: [['health', 'Check pediatricians, prescriptions and yearly cost.'], ['life', 'Match coverage to the years until the children are independent.'], ['disability', 'Keep the household running if you cannot work.']] },
  { id: 'business-owner', name: 'Business owner', line: 'Your family and your employees both rely on the business. Protect both.', picks: [['business', 'Group health, SHOP or ICHRA for your team.'], ['disability', 'Cover your own income, not only theirs.'], ['wealth', 'Plan for the loss of a partner or key person.']] },
  { id: 'pre-retiree', name: 'Nearing retirement', line: 'The next ten years set up the thirty after them.', picks: [['retirement', 'Find your monthly income gap.'], ['annuities', 'Turn some savings into contractual income.'], ['ltc', 'Apply while your health is on your side.']] },
  { id: 'retiree', name: 'Senior or retiree', line: 'Keep healthcare costs predictable and decide what you want to leave behind.', picks: [['medicare', 'Review your plan every fall.'], ['ltc', 'Know how care would be paid for.'], ['wealth', 'Put legacy and beneficiaries in order.']] },
]

// Hindi, Punjabi, Telugu and Kannada wording needs a check by a native speaker at Sewa before launch.
export const LANGUAGES = [
  { code: 'en', name: 'English', title: 'Ask in the language you think in.', body: 'Insurance is hard enough without translating it. Our advisors explain every option in English, Hindi, Punjabi, Telugu or Kannada.', button: 'WhatsApp us in English', message: 'Hello, I would like help with insurance in English.' },
  { code: 'hi', name: 'हिन्दी', title: 'अपनी भाषा में पूछिए।', body: 'हमारे सलाहकार आपको हर विकल्प हिन्दी में आसान शब्दों में समझाते हैं, ताकि आप भरोसे के साथ फ़ैसला ले सकें।', button: 'हिन्दी में WhatsApp करें', message: 'नमस्ते, मुझे हिन्दी में इंश्योरेंस के बारे में जानकारी चाहिए।' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', title: 'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਪੁੱਛੋ।', body: 'ਸਾਡੇ ਸਲਾਹਕਾਰ ਤੁਹਾਨੂੰ ਹਰ ਵਿਕਲਪ ਪੰਜਾਬੀ ਵਿੱਚ ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਸਮਝਾਉਂਦੇ ਹਨ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਭਰੋਸੇ ਨਾਲ ਫ਼ੈਸਲਾ ਲੈ ਸਕੋ।', button: 'ਪੰਜਾਬੀ ਵਿੱਚ WhatsApp ਕਰੋ', message: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਨੂੰ ਪੰਜਾਬੀ ਵਿੱਚ ਇੰਸ਼ੋਰੈਂਸ ਬਾਰੇ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ।' },
  { code: 'te', name: 'తెలుగు', title: 'మీ భాషలో అడగండి.', body: 'మా సలహాదారులు ప్రతి ఎంపికను తెలుగులో సులభమైన మాటల్లో వివరిస్తారు, తద్వారా మీరు నమ్మకంతో నిర్ణయం తీసుకోవచ్చు.', button: 'తెలుగులో WhatsApp చేయండి', message: 'నమస్కారం, నాకు తెలుగులో ఇన్సూరెన్స్ గురించి సమాచారం కావాలి.' },
  { code: 'kn', name: 'ಕನ್ನಡ', title: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕೇಳಿ.', body: 'ನಮ್ಮ ಸಲಹೆಗಾರರು ಪ್ರತಿಯೊಂದು ಆಯ್ಕೆಯನ್ನು ಕನ್ನಡದಲ್ಲಿ ಸರಳ ಪದಗಳಲ್ಲಿ ವಿವರಿಸುತ್ತಾರೆ, ಇದರಿಂದ ನೀವು ವಿಶ್ವಾಸದಿಂದ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಬಹುದು.', button: 'ಕನ್ನಡದಲ್ಲಿ WhatsApp ಮಾಡಿ', message: 'ನಮಸ್ಕಾರ, ನನಗೆ ಕನ್ನಡದಲ್ಲಿ ಇನ್ಶೂರೆನ್ಸ್ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.' },
]

export const WHY = [
  ['Personalized solutions', 'Insurance solutions tailored to your individual and family needs.'],
  ['Trusted advice', 'Professional guidance to help you understand your available options.'],
  ['Client-first approach', 'Your needs, priorities and financial protection are at the center of our approach.'],
  ['Carrier and coverage options', 'Guidance in exploring available insurance carriers and coverage options.'],
]

export const STEPS = [
  ['Book a consultation', 'Pick a 30-minute time online, or message us on WhatsApp.'],
  ['Tell us what you need', 'We review your family, budget and the coverage you already have.'],
  ['Compare your options', 'We set the options side by side and explain every term.'],
]

export const GENERAL_FAQS = [
  ['Does it cost more to use an advisor?', 'No. You pay the same premium whether you use an agent or not.'],
  ['Can I get help in Hindi, Punjabi, Telugu or Kannada?', 'Yes. Our advisors support English, Hindi, Punjabi, Telugu and Kannada. Choose your language on the quote form.'],
  ['Are you only available during open enrollment?', 'No. We support clients all year, including questions about a plan you already have.'],
  ['What should I bring to a consultation?', 'Any current policy, a list of your doctors and medicines for health coverage, and a rough monthly budget. If you do not have these, come anyway.'],
  ['Which states do you serve?', 'We are based in Princeton, New Jersey. Tell us your state on the quote form and we will confirm whether we can help there.'],
]

// Each answer adds points to services. The highest three are suggested.
export const QUIZ = [
  { q: 'Who are you looking to protect?', a: [
    ['Just me', { health: 2, disability: 2 }],
    ['My partner and me', { life: 2, health: 1, wealth: 1 }],
    ['My family with children', { life: 3, health: 2, disability: 1 }],
    ['My parents', { medicare: 3, ltc: 2 }],
    ['My employees', { business: 6, disability: 1 }],
  ] },
  { q: 'Which age group are they in?', a: [
    ['Under 35', { life: 1, disability: 2, health: 1 }],
    ['35 to 49', { life: 2, disability: 1, wealth: 1 }],
    ['50 to 64', { retirement: 3, ltc: 2, annuities: 2 }],
    ['65 or older', { medicare: 5, ltc: 1, annuities: 1 }],
  ] },
  { q: 'What worries you most right now?', a: [
    ['Medical bills', { health: 4, medicare: 1 }],
    ['My family losing my income', { life: 4, disability: 2 }],
    ['Being unable to work', { disability: 5 }],
    ['Running out of money in retirement', { annuities: 4, retirement: 4 }],
    ['The cost of care when I am older', { ltc: 5 }],
    ['Protecting what I have built', { wealth: 5 }],
  ] },
  { q: 'What coverage is in place today?', a: [
    ['None that I know of', { health: 2, life: 1 }],
    ['Only what my job gives me', { life: 2, disability: 2 }],
    ['Some policies of my own', { wealth: 2, retirement: 1 }],
    ['I am not sure', { wealth: 1, health: 1 }],
  ] },
]

// Quiz score, kept free of React so it can be checked on its own.
export function recommend(answers) {
  const score = {}
  answers.forEach((choice, i) => {
    for (const [key, n] of Object.entries(QUIZ[i].a[choice][1])) score[key] = (score[key] || 0) + n
  })
  // Medicare eligibility by age starts at 65, so it is never suggested to younger groups.
  if (answers[1] !== 3) delete score.medicare
  return Object.entries(score).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([key]) => key)
}

export const WEALTH_CHECK = [
  ['I have life insurance that I bought myself, outside work', 'life', 'Coverage through work usually ends with the job.'],
  ['I could pay my bills for a year if I could not work', 'disability', 'Disability insurance can replace part of your income.'],
  ['I have a plan to pay for long-term care', 'ltc', 'Medicare does not pay for most custodial care.'],
  ['I know how much monthly income I will have in retirement', 'retirement', 'Find the gap while there is time to close it.'],
  ['My beneficiaries are right on every policy and account', 'wealth', 'The form usually decides who is paid, not the will.'],
  ['If I own a business, there is a written plan if a partner dies', 'wealth', 'A buy-sell agreement needs money behind it.'],
]

export const MEDICARE_CHECK = [
  'Check whether you will be enrolled automatically through Social Security',
  'Ask your employer how your current plan works with Medicare',
  'List your doctors and hospitals',
  'List your medicines with doses',
  'Note your Part B start date, which opens the Medigap window',
]

export const STATES = 'New Jersey,New York,Pennsylvania,Connecticut,Delaware,Alabama,Alaska,Arizona,Arkansas,California,Colorado,District of Columbia,Florida,Georgia,Hawaii,Idaho,Illinois,Indiana,Iowa,Kansas,Kentucky,Louisiana,Maine,Maryland,Massachusetts,Michigan,Minnesota,Mississippi,Missouri,Montana,Nebraska,Nevada,New Hampshire,New Mexico,North Carolina,North Dakota,Ohio,Oklahoma,Oregon,Rhode Island,South Carolina,South Dakota,Tennessee,Texas,Utah,Vermont,Virginia,Washington,West Virginia,Wisconsin,Wyoming'.split(',')
