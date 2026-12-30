import { pageMetadata } from '@/lib/seo'
export const metadata = pageMetadata("Shop A-Bar Functional Chocolate | BeGood", "Shop BeGood A-Bar functional chocolate: a single 40 g bar for ₹200 or the Five Pack for ₹910. Made with natural ingredients, L-Theanine and magnesium glycinate.", "/shop")
import { getCustomerReviews } from '@/lib/reviews'
import PageClient from './PageClient'

// Refresh the server-rendered ratings hourly.
export const revalidate = 3600

export default async function Page() {
  // The Five Pack shows the single bar's reviews.
  return <PageClient abarReviews={await getCustomerReviews('begood-abar-001')} />
}
