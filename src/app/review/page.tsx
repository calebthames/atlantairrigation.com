import { redirect } from 'next/navigation'
import { absoluteUrl, SITE_URL } from '@/lib/site'

export const metadata = {
  title: 'Review Atlanta Irrigation',
  description: 'Had a great experience? Leave us a 5-star review!',
  alternates: {
    canonical: absoluteUrl('/review'),
  },
  openGraph: {
    title: 'Review Atlanta Irrigation on Google',
    description: 'Takes 60 seconds — we really appreciate it!',
    images: [`${SITE_URL}/review-card.png`],
  },
}

export default function ReviewPage() {
  redirect('https://g.page/r/CcOMktXQ1JJ6EBM/review')
}

