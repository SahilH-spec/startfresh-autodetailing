import { biz, type Faq } from './business';

export const faqSchema = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const serviceSchema = (o: { name: string; description: string; path: string; low: number; high: number; serviceType?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: o.name,
  serviceType: o.serviceType ?? o.name,
  description: o.description,
  url: new URL(o.path, biz.url).href,
  provider: { '@id': `${biz.url}/#business` },
  areaServed: ['Garland, TX', 'Richardson, TX', 'Plano, TX', 'Rowlett, TX', 'Sachse, TX', 'Wylie, TX'],
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: o.low,
    highPrice: o.high,
    url: `${biz.url}${biz.bookUrl}`,
  },
});
