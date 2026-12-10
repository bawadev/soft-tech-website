'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '../ui';
import { productKinds, type Product, type ProductKind } from '@/data/products';

export type PortfolioItem = Product & { industry: string };

type Filter = ProductKind | 'all';

const StatusBadge: React.FC<{ status: Product['status'] }> = ({ status }) =>
  status === 'live' ? (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-success-50 text-success-700 ring-1 ring-success-500/25">
      <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-success-500" />
      Live
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary-700 ring-1 ring-primary-500/25">
      <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-primary-400" />
      Demo
    </span>
  );

const ProductCard: React.FC<{ product: PortfolioItem; priority: boolean }> = ({ product, priority }) => (
  <article className="group h-full flex flex-col bg-white/70 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden border border-primary-100/40 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
    {/* Browser window holding the real product screenshot, as on the home page */}
    <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary-100 via-primary-50 to-white">
      <div
        aria-hidden
        className="absolute -top-16 -right-12 w-56 h-56 rounded-full bg-primary-300/45 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-20 -left-10 w-48 h-48 rounded-full bg-primary-200/40 blur-3xl pointer-events-none"
      />
      <div className="absolute inset-4 sm:inset-5 rounded-xl overflow-hidden bg-white shadow-[0_22px_50px_-14px_rgba(15,42,80,0.45)] ring-1 ring-primary-900/15 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5 h-7 px-3 bg-secondary-200/80 border-b border-secondary-300/70">
          <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
          <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
          <span className="w-2 h-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 truncate text-[10px] sm:text-[11px] text-secondary-600 font-mono">
            {product.domain}
          </span>
        </div>
        <div className="relative h-[calc(100%-1.75rem)]">
          <Image
            src={product.image}
            alt={`${product.title} product screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 420px"
            className="object-cover object-top"
            priority={priority}
          />
        </div>
      </div>
    </div>

    <div className="p-5 sm:p-6 flex flex-col flex-grow">
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-primary-700">{product.industry}</span>
        <StatusBadge status={product.status} />
      </div>
      <h2 className="heading-4 mb-2">{product.title}</h2>
      <p className="text-secondary-700 mb-4 flex-grow">{product.description}</p>

      <ul className="flex flex-wrap gap-1.5 sm:gap-2 mb-5" aria-label={`${product.title} is built with`}>
        {product.tags.map((tag) => (
          <li key={tag} className="px-2.5 py-1 bg-secondary-100 text-secondary-700 rounded-lg text-xs sm:text-sm">
            {tag}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button variant="outline" size="sm" href={`/case-studies/${product.caseStudySlug}`}>
          View case study<span className="sr-only">: {product.title}</span>
        </Button>
        <a
          href={product.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-primary-700 hover:text-primary-900 underline-offset-4 hover:underline transition-colors"
        >
          {product.status === 'live' ? 'Visit live site' : 'Try the demo'}
          <span className="sr-only">: {product.title} (opens in a new tab)</span>
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  </article>
);

export const PortfolioGrid: React.FC<{ items: PortfolioItem[] }> = ({ items }) => {
  const [filter, setFilter] = useState<Filter>('all');

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: items.length },
    ...productKinds.map((kind) => ({
      id: kind.id,
      label: kind.label,
      count: items.filter((item) => item.kinds.includes(kind.id)).length,
    })),
  ];

  const shown = filter === 'all' ? items : items.filter((item) => item.kinds.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter products by kind" className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 md:mb-12">
        {filters.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
                active
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
              }`}
            >
              {f.label}
              <span className={`text-sm ${active ? 'text-primary-100' : 'text-secondary-500'}`}>{f.count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} of {items.length} products
      </p>

      {/* Flex, not grid, so a short last row (7 cards in 3 columns, 2 after a filter) is centred */}
      <ul className="flex flex-wrap justify-center gap-6 lg:gap-8">
        {shown.map((product, index) => (
          <li
            key={product.caseStudySlug}
            className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-2rem)/2)] xl:w-[calc((100%-4rem)/3)]"
          >
            <ProductCard product={product} priority={index < 2} />
          </li>
        ))}
      </ul>
    </>
  );
};
