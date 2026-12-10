import React from 'react';
import type { Metadata } from 'next';
import type { ItemList, WithContext } from 'schema-dts';
import { Navigation, Footer, Container, Button } from '@/components/ui';
import { PortfolioGrid, type PortfolioItem } from '@/components/sections/PortfolioGrid';
import { products } from '@/data/products';
import { getCaseStudyBySlug } from '@/data/case-studies';
import { generateBreadcrumbSchema } from '@/lib/seo/schemas';

const pageUrl = 'https://softx.world/portfolio';

const description = `${products.length} products SoftX World designed, built and shipped end to end: mobile apps, web platforms, AI tools and digital health, each with a case study and a live site or demo.`;

export const metadata: Metadata = {
  title: 'Portfolio: Products We Designed, Built and Shipped',
  description,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: pageUrl,
    siteName: 'SoftX World',
    title: 'Portfolio | SoftX World',
    description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SoftX World — Enterprise Software, Built the Human Way',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio | SoftX World',
    description,
    images: ['/twitter-image.jpg'],
    creator: '@SoftxWorld',
    site: '@SoftxWorld',
  },
};

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Home', url: 'https://softx.world' },
  { name: 'Portfolio', url: pageUrl },
]);

const itemListSchema: WithContext<ItemList> = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'SoftX World portfolio',
  numberOfItems: products.length,
  itemListElement: products.map((product, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: product.title,
    url: `https://softx.world/case-studies/${product.caseStudySlug}`,
  })),
};

export default function PortfolioPage() {
  const items: PortfolioItem[] = products.map((product) => ({
    ...product,
    industry: getCaseStudyBySlug(product.caseStudySlug)?.industry ?? '',
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <Navigation />

      <main>
        <section className="pt-32 pb-12 md:pb-16 bg-primary-50/70">
          <Container>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-700 mb-4">Portfolio</p>
              <h1 className="heading-1 mb-6">
                Products we&apos;ve <span className="text-gradient">designed, built and shipped</span>
              </h1>
              <p className="text-lg sm:text-xl text-secondary-700">
                Every product here was designed, built and shipped end to end by SoftX: mobile apps, web
                platforms, AI tools and digital health. Filter by kind, read how each one was built, or open it
                and try it yourself.
              </p>
            </div>
          </Container>
        </section>

        <section className="py-12 md:py-16 bg-white/70" aria-label="Products">
          <Container>
            <PortfolioGrid items={items} />
          </Container>
        </section>

        <section className="pb-16 md:pb-24 bg-white/70">
          <Container>
            <div className="rounded-2xl sm:rounded-3xl bg-primary-700 text-white text-center px-6 py-10 sm:px-12 sm:py-14 shadow-xl">
              <h2 className="heading-2 text-white mb-4">Have a product in mind?</h2>
              <p className="text-lg text-primary-100 max-w-2xl mx-auto mb-8">
                Tell us about your product and your customers. A senior engineer, not a sales team, will read it
                and reply.
              </p>
              <Button variant="secondary" size="lg" href="/#contact">
                Start a conversation
              </Button>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
