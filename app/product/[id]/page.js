import { notFound, permanentRedirect } from 'next/navigation'
import { products, getProductById, RETIRED_PRODUCT_IDS } from '@/lib/products'
import { pageMetadata, productSchema, breadcrumbSchema } from '@/lib/seo'
import StructuredData from '@/components/StructuredData'
import { getCustomerReviews } from '@/lib/reviews'
import ProductClient from './ProductClient'

// Refresh the server-rendered reviews hourly.
export const revalidate = 3600

// Retired product links are handled by the redirect below.
export const dynamicParams = true
export function generateStaticParams() {
  return products.map(p => ({ id: p.id }))
}
function findProduct(id) {
  if (RETIRED_PRODUCT_IDS.includes(id)) permanentRedirect('/shop')
  const product = getProductById(id)
  if (!product) notFound()
  return product
}
export async function generateMetadata({ params }) {
  const { id } = await params
  const product = findProduct(id)
  const metadata = pageMetadata(product.metaTitle || product.name + ' | ' + product.category + ' | BeGood', product.metaDescription || product.shortDescription, '/product/' + id, product.image)
  if (product.upcoming || product.comingSoon) metadata.robots = { index: false, follow: true }
  return metadata
}
export default async function ProductPage({ params }) {
  const { id } = await params
  const product = findProduct(id)
  const reviews = product.comingSoon ? [] : await getCustomerReviews(product.bundleOf || product.id)
  return <><StructuredData data={productSchema(product)} /><StructuredData data={breadcrumbSchema(product)} /><ProductClient product={product} initialReviews={reviews} /></>
}
