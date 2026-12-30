import { MongoClient } from 'mongodb'
import { feedbackToReview } from '@/lib/feedbackToReview'

let clientPromise = null

function getClient() {
  const url = process.env.MONGO_URL || process.env.MONGO_URI
  if (!url) return null
  if (!clientPromise) {
    clientPromise = MongoClient.connect(url, { serverSelectionTimeoutMS: 5000 }).catch((error) => {
      clientPromise = null
      throw error
    })
  }
  return clientPromise
}

/**
 * Approved customer reviews, read on the server so the HTML that search engines
 * receive shows the same rating and count as the page a visitor sees. The
 * filters must match GET /api/products/:id/reviews.
 *
 * Feedback-form answers (`details`, e.g. anxiety scores) are left out here on
 * purpose: they are health information and should not go into indexed HTML.
 * Never throws: without a database the page falls back to the seed reviews.
 */
export async function getCustomerReviews(productId) {
  try {
    const client = await getClient()
    if (!client) return []
    const db = client.db()
    const [reviews, published] = await Promise.all([
      db.collection('reviews').find({ productId, approved: { $ne: false } }).sort({ date: -1 }).limit(100).toArray(),
      db.collection('feedback_submissions').find({ productId, publishedAsReview: true }).sort({ createdAt: -1 }).limit(100).toArray()
    ])
    return [...reviews, ...published.map(feedbackToReview).filter(Boolean)].map((r) => ({
      name: r.name || '',
      role: r.role || 'Verified buyer',
      rating: Number(r.rating) || 0,
      comment: r.comment || '',
      date: r.date ? String(r.date instanceof Date ? r.date.toISOString() : r.date) : '',
      incentivised: !!r.incentivised
    }))
  } catch (error) {
    console.error('Could not load customer reviews:', error.message)
    return []
  }
}
