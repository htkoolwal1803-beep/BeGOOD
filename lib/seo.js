import { SHIPPING_CONFIG } from '@/lib/constants'

export const SITE_URL = 'https://begoodshop.in'
export const PRODUCT_IMAGE = '/images/a-bar-box-front.webp'

// Facts here are repeated by search engines and AI assistants. Keep them true.
export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'BeGood',
  url: SITE_URL,
  logo: `${SITE_URL}/begood-logo.png`,
  description: 'BeGood is a Jaipur-based functional food brand. Its first product, A-Bar, is a 40 g functional chocolate bar with L-Theanine, magnesium glycinate and chicory root, made for calmer, clearer high-stakes moments such as exams, interviews and presentations.',
  address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' },
  areaServed: { '@type': 'Country', name: 'India' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', url: `${SITE_URL}/contact`, telephone: '+91-8000366966', email: 'support@begoodshop.in', availableLanguage: ['English', 'Hindi'] },
}

// Only for questions and answers that are visible on the same page.
export function faqSchema(items) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}

export function articleSchema({ title, description, path, datePublished, dateModified }) {
  const url = `${SITE_URL}${path}`
  return {
    '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`,
    headline: title, description, url, mainEntityOfPage: url,
    image: [new URL(PRODUCT_IMAGE, SITE_URL).href],
    datePublished, dateModified: dateModified || datePublished,
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

export function pageMetadata(title, description, path, image = PRODUCT_IMAGE) {
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: {
      type: 'website', siteName: 'BeGood', locale: 'en_IN',
      title, description, url: `${SITE_URL}${path}`,
      images: [{ url: image, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export function productSchema(product) {
  const url = `${SITE_URL}/product/${product.id}`
  const schema = {
    '@context': 'https://schema.org', '@type': 'Product', '@id': `${url}#product`,
    name: product.name, description: product.metaDescription || product.shortDescription,
    image: [new URL(product.image, SITE_URL).href],
    sku: product.id, url, brand: { '@type': 'Brand', name: 'BeGood' },
    category: product.category,
  }
  // Never publish a zero-price offer for an unlaunched concept.
  if (!product.upcoming && !product.comingSoon && product.price > 0) {
    schema.offers = {
      '@type': 'Offer', url, priceCurrency: 'INR', price: product.price,
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': `${SITE_URL}/#organization` },
      // Matches the refund policy page: no returns.
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy', applicableCountry: 'IN',
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
        merchantReturnLink: `${SITE_URL}/refund`,
      },
    }
    // Below the free threshold the fee depends on distance, so state no figure.
    if (product.price >= SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD) {
      schema.offers.shippingDetails = {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'INR' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' },
      }
    }
  }
  // Stock and reviews are not verified by the static catalogue; omit both.
  return schema
}

export function breadcrumbSchema(product) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Shop', item: `${SITE_URL}/shop` },
      { '@type': 'ListItem', position: 2, name: product.name, item: `${SITE_URL}/product/${product.id}` },
    ],
  }
}

