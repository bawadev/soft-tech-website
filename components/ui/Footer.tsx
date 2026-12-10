import React from 'react';
import Link from 'next/link';
import { Container } from './Container';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-900 text-white py-12 border-t border-primary-800">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <Logo tone="light" />
            </div>
            <p className="text-secondary-300 mb-4 max-w-md">
              Enterprise software, built the human way. Senior engineers, designers, and strategists from Sri Lanka's leading software companies — building platforms designed to last for decades, for a deliberately small roster of clients.
            </p>
            <p className="text-secondary-400 text-sm mb-4">
              Founded 2017 · Engineering pedigree from global enterprises
            </p>

            {/* Social Media Links */}
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/softx-world"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 focus:ring-offset-secondary-900"
                aria-label="Follow us on LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com/SoftxWorld"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 focus:ring-offset-secondary-900"
                aria-label="Follow us on Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="heading-6 text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/#about" className="text-secondary-300 hover:text-primary-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-secondary-300 hover:text-primary-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-secondary-300 hover:text-primary-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-secondary-300 hover:text-primary-400 transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="heading-6 text-white mb-4">Blog Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog?category=AI" className="text-secondary-300 hover:text-primary-400 transition-colors">
                  AI & Engineering
                </Link>
              </li>
              <li>
                <Link href="/blog?category=Automation" className="text-secondary-300 hover:text-primary-400 transition-colors">
                  Automation
                </Link>
              </li>
              <li>
                <Link href="/blog?category=Marketing" className="text-secondary-300 hover:text-primary-400 transition-colors">
                  Marketing
                </Link>
              </li>
              <li>
                <Link href="/blog?category=Technology" className="text-secondary-300 hover:text-primary-400 transition-colors">
                  Technology
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="heading-6 text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-secondary-300">Platform Engineering</li>
              <li className="text-secondary-300">Mobile Products</li>
              <li className="text-secondary-300">Design & Research</li>
              <li className="text-secondary-300">Growth & Strategy</li>
              <li className="text-secondary-300">Long-Term Partnership</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-900/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-secondary-400 text-sm mb-4 md:mb-0">
              © {currentYear} Softx LLC (Softx World). All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-secondary-400 hover:text-primary-400 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-secondary-400 hover:text-primary-400 text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};
