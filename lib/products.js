import { PRODUCT_IMAGE as ABAR_HERO_SRC } from '@/lib/seo'

export const abarKeyIngredients = [
  {
    name: 'L-Theanine',
    image: '/ingredients/l-theanine.jpg',
    benefit: 'An amino acid studied for supporting relaxed alertness without drowsiness.'
  },
  {
    name: 'Magnesium Glycinate',
    benefit: 'A chelated form of magnesium that supports normal nervous-system function.'
  },
  {
    name: 'Chicory Root Extract',
    benefit: 'Chicory root is a source of fibre included in the formulation.'
  }
]

export const abarFullIngredients = [
  { name: 'Dates' },
  { name: 'Almond Butter' },
  { name: 'Roasted Oats' },
  { name: 'Cocoa Butter' },
  { name: 'Almond Flour' },
  { name: 'Pumpkin Seeds' },
  { name: 'Walnuts' },
  { name: 'Inulin (from Chicory)' },
  { name: 'Cocoa Powder (alkalised)' },
  { name: 'Humectant (INS 422)' },
  { name: 'Vanilla Extract' },
  { name: 'Emulsifier (INS 322, sunflower lecithin)' },
  { name: 'Instant Coffee' },
  { name: 'L-Theanine' },
  { name: 'Magnesium Glycinate' },
  { name: 'Vitamin E' },
  { name: 'Pink Salt' }
]

export const abarIngredientsList = abarFullIngredients
  .map((ingredient) => ingredient.name)
  .join(', ')

export const products = [
  {
    id: 'begood-abar-001',
    name: 'A-Bar',
    tagline: 'Just Feel It',
    shortDescription: 'A functional chocolate bar created for calmer, clearer high-stakes moments.',
    metaTitle: 'A-Bar: L-Theanine Chocolate Bar, 40 g | BeGood',
    metaDescription: '40 g chocolate bar with 140 mg L-Theanine and 68 mg magnesium. Sweetened with dates, no added sugar. ₹200.',
    fullDescription: 'A-Bar is a convenient calm-focus ritual for exams, interviews, presentations and demanding workdays. The formula combines L-Theanine, magnesium glycinate and chicory root with whole-food ingredients like oats, almond butter, walnuts and dates. Made with natural ingredients and sweetened with dates.',
    image: ABAR_HERO_SRC,
    category: 'Functional Chocolate',
    featured: true,
    weight: '40g',
    price: 200,
    stock: 100,
    keyAspects: [
      'L-Theanine',
      'Magnesium Glycinate',
      'Chicory Root Extract',
      'Sweetened with dates',
      'Made with natural ingredients',
      '40 g per bar'
    ],
    ingredients: abarKeyIngredients,
    fullIngredients: abarFullIngredients,
    benefits: [
      'Supports relaxed alertness',
      'Supports normal nervous-system function',
      'Designed for calm focus without drowsiness',
      'A convenient chocolate-format ritual',
      'Made for high-stakes moments'
    ],
    occasions: [
      'Before an exam',
      'Before an interview',
      'Before a presentation',
      'During a demanding workday',
      'Before an important conversation',
      'Whenever you want a calmer pre-performance ritual'
    ],
    ingredientsList: abarIngredientsList,
    howItWorks: 'A-Bar brings three functional ingredients into one easy ritual. L-Theanine is studied for relaxed alertness, magnesium supports normal nervous-system function, and chicory root contributes fibre. Ingredient research does not establish the effects of the finished A-Bar. The chocolate format makes the routine simple to use before moments that matter.',
    usage: 'Enjoy one bar shortly before a high-stakes moment. A specific onset time has not been established for A-Bar. Individual experiences vary. Do not use this food as a substitute for medical care.',
    reviews: [
      {
        name: 'Siddhant',
        role: 'Student',
        rating: 5,
        comment: 'I was not able to concentrate due to overthinking. After eating the bar … it felt so relaxed and calm. Plus it tastes amazing!',
        date: '2026-06-02'
      },
      {
        name: 'Saksham Jain',
        role: 'Working Professional',
        rating: 5,
        comment: 'I had an interview and I was not fully prepared and so was very nervous, but after eating it I gave answers very calmly and luckily cracked it too. Worth every rupee!',
        date: '2026-05-21'
      },
      {
        name: 'Shubhe Aditya',
        role: 'Customer',
        rating: 5,
        comment: 'I had a fight with my girlfriend and I was thinking so much about it. I wasted an hour thinking about it and then I ate it and it just all felt so normal and relaxing. I think it just saved me time.',
        date: '2026-05-14'
      }
    ]
  },
  {
    id: 'begood-abar-5pack',
    name: 'A-Bar Five Pack',
    tagline: 'Keep one within reach',
    shortDescription: 'Five A-Bars for exam season, interview rounds and everything in between.',
    metaTitle: 'A-Bar Five Pack: 5 L-Theanine Chocolate Bars | BeGood',
    metaDescription: 'Five 40 g A-Bars with L-Theanine and magnesium glycinate for exam season and interview rounds. ₹910, save ₹90, free delivery.',
    fullDescription: 'Five A-Bars in one box for stretches where high-stakes moments arrive back to back. Keep one in your bag, one at your desk and one at home.',
    image: ABAR_HERO_SRC,
    category: 'Functional Chocolate',
    featured: true,
    weight: '5 × 40g',
    price: 910,
    compareAtPrice: 1000,
    stock: 100,
    bundleOf: 'begood-abar-001',
    bundleQty: 5,
    keyAspects: ['5 × A-Bar (40g each)', 'Save ₹90 vs single bars', 'Made with natural ingredients', 'L-Theanine', 'Magnesium Glycinate', '40 g per bar'],
    ingredients: abarKeyIngredients,
    fullIngredients: abarFullIngredients,
    benefits: ['Supports relaxed alertness', 'Supports normal nervous-system function', 'Keep a calm-focus ritual within reach'],
    occasions: ['Exam season', 'Interview rounds', 'A run of presentations', 'Demanding work stretches'],
    ingredientsList: abarIngredientsList,
    howItWorks: 'Each A-Bar combines L-Theanine, magnesium glycinate and chicory root in a convenient chocolate-format ritual for calmer, clearer high-stakes moments.',
    usage: 'Enjoy one bar shortly before a high-stakes moment. A specific onset time has not been established for A-Bar. Individual experiences vary.'
  },
  {
    id: 'begood-ppowder',
    name: 'P-Powder',
    tagline: 'For period-day comfort',
    shortDescription: 'For period-day comfort. Launching January–March 2027, only on begoodshop.in.',
    fullDescription: "P-Powder is a tasty, water-mixable powder that you have to take for 4 days, from day -1 to day 3 of your period. It will help you with your muscle cramps, your pain in the abdomen area, and mood regulation. It is made with all natural ingredients, so taking it for an additional 1 to 2 days wouldn't be harmful if your period is delayed by 1 to 2 days. Launching January–March 2027, exclusively on begoodshop.in.",
    launchWindow: 'January–March 2027',
    image: '/coming-soon-placeholder.svg',
    category: 'Coming soon',
    featured: false,
    upcoming: true,
    comingSoon: true,
    launchDate: 'January–March 2027',
    price: 0,
    weight: 'TBA'
  }
]

export function getProductById(id) {
  return products.find((product) => product.id === id)
}

// Retired bundles still appear in past orders, so keep their bar counts here.
const RETIRED_BUNDLE_QTY = { 'begood-abar-2pack': 2 }

// Affiliates earn per bar, so a Five Pack counts as 5 units, not 1.
export function countUnits(lines) {
  if (!Array.isArray(lines)) return 0
  return lines.reduce((sum, line) => {
    const id = line.productId || line.id
    const perItem = getProductById(id)?.bundleQty || RETIRED_BUNDLE_QTY[id] || 1
    return sum + (line.quantity || 0) * perItem
  }, 0)
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured && !product.upcoming)
}

export function getUpcomingProducts() {
  return products.filter((product) => product.upcoming)
}

export const HAMPER_PRODUCT_IDS = ['begood-rakhi-hamper']

// Retain IDs for historical orders and reject old saved-cart checkout attempts.
export const RETIRED_PRODUCT_IDS = ['begood-rakhi-hamper', 'begood-abar-2pack', 'begood-pbar-upcoming']

export function isHamperProduct(idOrItem) {
  if (!idOrItem) return false
  const id = typeof idOrItem === 'string' ? idOrItem : (idOrItem.id || idOrItem.productId)
  if (id && HAMPER_PRODUCT_IDS.includes(id)) return true
  const category = typeof idOrItem === 'object' ? idOrItem.category : null
  return typeof category === 'string' && category.toLowerCase().includes('hamper')
}

export function cartHasHamper(items) {
  return Array.isArray(items) && items.some(isHamperProduct)
}

export function getReviews(product) {
  if (Array.isArray(product?.reviews) && product.reviews.length) return product.reviews
  if (product?.bundleOf) {
    const base = products.find((item) => item.id === product.bundleOf)
    if (Array.isArray(base?.reviews)) return base.reviews
  }
  return []
}

export function getReviewCount(product) {
  return getReviews(product).length
}

export function getAverageRating(product) {
  const reviews = getReviews(product)
  if (!reviews.length) return null
  const total = reviews.reduce((sum, review) => sum + (Number(review.rating) || 0), 0)
  return Math.round((total / reviews.length) * 10) / 10
}

export function getSortedReviews(product) {
  return [...getReviews(product)].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
}

export function getFeaturedReviews(limit = 3) {
  return products
    .flatMap((product) => getReviews(product).map((review) => ({ ...review, productName: product.name })))
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
    .slice(0, limit)
}
