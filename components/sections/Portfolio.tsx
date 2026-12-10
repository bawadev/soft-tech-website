'use client';

import React from 'react';
import Image from 'next/image';
import { Button, ScrollReveal } from '../ui';
import { products } from '@/data/products';

export const Portfolio: React.FC = () => {
  return (
    <section
      id="portfolio"
      className="relative pt-16 md:pt-24 lg:pt-32 bg-primary-50/70"
    >
      {/* ── Title ── sticks below nav, stays visible above cards */}
      <div
        className="sticky top-[77px] z-20 py-3 sm:py-6 bg-white/70 backdrop-blur-md shadow-[0_2px_8px_rgba(0,0,0,0.06)] border-b border-primary-100/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fadeUp">
            <div className="text-center">
              <h2 className="heading-2 mb-2 sm:mb-4">
                Our <span className="text-gradient">Products</span>
              </h2>
              <p className="hidden sm:block text-base sm:text-lg md:text-xl text-secondary-700 max-w-prose mx-auto px-4">
                Products we&apos;ve designed, built, and shipped end to end — from mobile and web apps to AI-powered platforms.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* ── Stacking project cards ── each sticks with ascending z-index + top offset */}
      {products.map((project, index) => (
        <React.Fragment key={index}>
          <div
            className="px-4 sm:px-6 lg:px-8"
            style={{
              position: 'sticky',
              top: `calc(var(--portfolio-card-base) + ${index * 16}px)`,
              zIndex: 12 + index * 2,
            }}
          >
            <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden border border-primary-100/40">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch lg:min-h-[420px] lg:divide-x lg:divide-primary-100/60">
                {/* Image */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative h-[220px] sm:h-[360px] lg:h-full group overflow-hidden bg-gradient-to-br from-primary-100 via-primary-50 to-white">
                    {/* brand glow behind the window */}
                    <div
                      aria-hidden
                      className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-primary-300/45 blur-3xl pointer-events-none"
                    />
                    <div
                      aria-hidden
                      className="absolute -bottom-24 -left-12 w-64 h-64 rounded-full bg-primary-200/40 blur-3xl pointer-events-none"
                    />
                    {/* browser window holding the real product screenshot */}
                    <div className="absolute inset-5 sm:inset-8 rounded-xl overflow-hidden bg-white shadow-[0_22px_50px_-14px_rgba(15,42,80,0.45)] ring-1 ring-primary-900/15 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                      <div className="flex items-center gap-1.5 h-7 sm:h-8 px-3 bg-secondary-200/80 border-b border-secondary-300/70">
                        <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                        <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                        <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                        <span className="ml-2 truncate text-[10px] sm:text-[11px] text-secondary-600 font-mono">
                          {project.domain}
                        </span>
                      </div>
                      <div className="relative h-[calc(100%-1.75rem)] sm:h-[calc(100%-2rem)]">
                        <Image
                          src={project.image}
                          alt={`${project.title} product screenshot`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-4 sm:p-8 lg:p-10 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="heading-3 mb-2 sm:mb-4">{project.title}</h3>
                  <p className="text-sm sm:text-lg text-secondary-700 mb-3 sm:mb-6">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-6">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-lg text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="outline" href={`/case-studies/${project.caseStudySlug}`}>View Case Study</Button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-700 hover:text-primary-900 underline-offset-4 hover:underline transition-colors"
                    >
                      {project.status === 'live' ? 'Visit live site' : 'Try the demo'}
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll room spacer */}
          <div className="h-[40vh] sm:h-[50vh]" />
        </React.Fragment>
      ))}

      {/* ── Last panel: "See more" → /portfolio ── stacks on the cards like one more product;
           it keeps the card grid so it covers the card underneath on every screen size */}
      <div
        className="px-4 sm:px-6 lg:px-8"
        style={{
          position: 'sticky',
          top: `calc(var(--portfolio-card-base) + ${products.length * 16}px)`,
          zIndex: 12 + products.length * 2,
        }}
      >
        {/* More opaque than the product cards: through 70% white, the dark screenshot of the
            card underneath showed as a smudge behind this panel's text */}
        <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden border border-primary-100/40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch lg:min-h-[420px] lg:divide-x lg:divide-primary-100/60">
            {/* Every product at a glance */}
            <div className={products.length % 2 === 1 ? 'lg:order-2' : ''}>
              <div className="relative h-[220px] sm:h-[360px] lg:h-full overflow-hidden bg-gradient-to-br from-primary-100 via-primary-50 to-white">
                <div
                  aria-hidden
                  className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-primary-300/45 blur-3xl pointer-events-none"
                />
                <div
                  aria-hidden
                  className="absolute -bottom-24 -left-12 w-64 h-64 rounded-full bg-primary-200/40 blur-3xl pointer-events-none"
                />
                <div aria-hidden className="absolute inset-5 sm:inset-8 grid grid-cols-4 gap-2 sm:gap-3 content-center">
                  {products.map((product) => (
                    <div
                      key={product.caseStudySlug}
                      className="relative aspect-[4/3] rounded-lg overflow-hidden bg-white shadow-[0_10px_24px_-10px_rgba(15,42,80,0.45)] ring-1 ring-primary-900/10"
                    >
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 25vw, 160px"
                        className="object-cover object-top"
                      />
                    </div>
                  ))}
                  <div className="aspect-[4/3] rounded-lg bg-primary-600/90 ring-1 ring-primary-700/30 flex items-center justify-center">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-4 sm:p-8 lg:p-10 flex flex-col justify-center ${products.length % 2 === 1 ? 'lg:order-1' : ''}`}>
              <h3 className="heading-3 mb-2 sm:mb-4">Explore the full portfolio</h3>
              <p className="text-sm sm:text-lg text-secondary-700 mb-3 sm:mb-6">
                All {products.length} products on one page. Filter them by mobile, web, AI and health, then read how each one was built or open it and try it yourself.
              </p>
              <div>
                <Button href="/portfolio">
                  See more<span className="sr-only"> products</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll room spacer */}
      <div className="h-[40vh] sm:h-[50vh]" />

      {/* Spacer after last card */}
      <div className="relative z-30 bg-white/70 pb-16 md:pb-24 lg:pb-32" />
    </section>
  );
};
