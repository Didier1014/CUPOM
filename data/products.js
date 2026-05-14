export const products = {
  '197': {
    id: '197',
    name: 'Reddem Code - Digital Marketing Course',
    description: 'Master digital marketing from zero to advanced',
    price: 19700,
    priceDisplay: 'ZAR 197',
    features: [
      'Lifetime Access',
      '50+ Recorded Lessons',
      'Exclusive Bonuses',
      'Certificate of Completion'
    ],
    image: '/images/product-197.jpg',
    stripePriceId: 'price_main',
    stripeCheckoutLink: 'https://app.quorapay.online/pay/cfbaa652-ab06-4c4c-8869-974b1f26ffc2',
    upsellId: '297',
    downsellId: null
  },
  '297': {
    id: '297',
    name: 'Lifetime Access - All Access Pass',
    description: 'Unlimited access to all courses + priority support',
    price: 21900,
    priceDisplay: 'ZAR 219',
    features: [
      'Unlimited Access',
      'All Future Courses',
      'Priority Support',
      'Exclusive Community'
    ],
    image: '/images/product-297.jpg',
    stripePriceId: 'price_upsell',
    stripeCheckoutLink: 'https://app.quorapay.online/pay/cfbaa652-ab06-4c4c-8869-974b1f26ffc2',
    upsellId: null,
    downsellId: '197'
  }
}

export const upsells = {
  '297': {
    id: '297',
    productId: '297',
    name: 'Lifetime Access - All Access Pass',
    description: 'Unlimited access to all current and future courses + priority support',
    originalPrice: 99700,
    originalPriceDisplay: 'From ZAR 997',
    price: 21900,
    priceDisplay: 'For only ZAR 219',
    installment: 'or 12x ZAR 21,90',
    savings: 700,
    savingsDisplay: 'SAVE ZAR 700',
    image: '/images/upsell-297.jpg',
    stripeCheckoutLink: 'https://app.quorapay.online/pay/cfbaa652-ab06-4c4c-8869-974b1f26ffc2',
    countdownMinutes: 15,
    socialProof: '+1,247 people already grabbed this offer today',
    avatarCount: 1247
  }
}

export const downsells = {
  '197': {
    id: '197',
    productId: '197',
    name: 'Exclusive Networking Group',
    description: 'Connect with like-minded entrepreneurs and professionals in our private community',
    originalPrice: 19700,
    originalPriceDisplay: 'From ZAR 197',
    price: 4700,
    priceDisplay: 'For only ZAR 47',
    installment: 'or 10x ZAR 4,70',
    savings: 150,
    savingsDisplay: 'SAVE ZAR 150',
    image: '/images/downsell-197.jpg',
    stripeCheckoutLink: 'https://app.quorapay.online/pay/cfbaa652-ab06-4c4c-8869-974b1f26ffc2',
    countdownMinutes: 15,
    socialProof: '+847 people already grabbed this offer today',
    avatarCount: 847
  }
}

export function getProductById(id) {
  return products[id] || null
}

export function getUpsellById(id) {
  return upsells[id] || null
}

export function getDownsellById(id) {
  return downsells[id] || null
}

export function getThankYouContent(productId) {
  const product = products[productId]
  if (!product) return null

  return {
    headline: `Congratulations! You secured your spot!`,
    subtitle: `Your purchase was successful!`,
    orderNumber: `ORD-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
    products: [
      {
        name: product.name,
        description: product.description,
        price: product.priceDisplay
      }
    ],
    total: product.priceDisplay,
    paymentMethod: 'Credit Card •••• 4242',
    nextSteps: [
      {
        step: 1,
        title: 'Check your email',
        description: 'We sent your access details to your email'
      },
      {
        step: 2,
        title: 'Create your account',
        description: 'Click the link in your email and set your password'
      },
      {
        step: 3,
        title: 'Start learning',
        description: 'Access the members area and start now'
      }
    ]
  }
}