export const siteMetadata = {
  title: 'Premium Fashion & Lifestyle Products | mettā muse',
  description: 'Discover high-quality fashion, electronics, jewelry and accessories. Shop the latest trends with exclusive designs from artisans worldwide. Free shipping on orders over $50.',
  siteUrl: 'https://yourdomain.com',
  author: 'mettā muse',
  keywords: 'fashion, lifestyle, e-commerce, shopping, premium products, artisan products',
};

export function generateProductSchema(product) {
  return {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.title,
    image: product.image,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: 'mettā muse',
    },
    offers: {
      '@type': 'Offer',
      url: `${siteMetadata.siteUrl}/products/${product.id}`,
      priceCurrency: 'USD',
      price: product.price,
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating?.rate || 4.5,
      reviewCount: product.rating?.count || 100,
    },
  };
}

export function generateWebPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Product Listing Page',
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    publisher: {
      '@type': 'Organization',
      name: 'mettā muse',
      logo: {
        '@type': 'ImageObject',
        url: `${siteMetadata.siteUrl}/logo.png`,
      },
    },
  };
}