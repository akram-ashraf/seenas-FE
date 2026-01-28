'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ShoppingCartIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-gray-200">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="text-xl md:text-2xl font-serif font-bold text-primary">
              Seena's Homely Pickles
            </span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop navigation */}
        <div className="hidden lg:flex lg:gap-x-8">
          <Link href="/products" className="text-sm font-medium leading-6 text-gray-900 hover:text-primary transition-colors">
            Shop
          </Link>
          <button
            onClick={() => {
              const storySection = document.getElementById('story');
              storySection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-sm font-medium leading-6 text-gray-900 hover:text-primary transition-colors"
          >
            Story
          </button>
          <button
            onClick={() => {
              const footerSection = document.getElementById('footer');
              footerSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-sm font-medium leading-6 text-gray-900 hover:text-primary transition-colors"
          >
            Contact
          </button>
        </div>

        {/* Cart icon */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link href="/cart" className="text-sm font-medium leading-6 text-gray-900 hover:text-primary transition-colors">
            <ShoppingCartIcon className="h-6 w-6" aria-label="Shopping cart" />
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 z-50" />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <Link href="/" className="-m-1.5 p-1.5" onClick={() => setMobileMenuOpen(false)}>
                <span className="text-xl font-serif font-bold text-primary">
                  Seena's
                </span>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  <Link
                    href="/products"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-medium leading-7 text-gray-900 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Shop
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setTimeout(() => {
                        const storySection = document.getElementById('story');
                        storySection?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="-mx-3 block w-full text-left rounded-lg px-3 py-2 text-base font-medium leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Story
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setTimeout(() => {
                        const footerSection = document.getElementById('footer');
                        footerSection?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="-mx-3 block w-full text-left rounded-lg px-3 py-2 text-base font-medium leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Contact
                  </button>
                  <Link
                    href="/cart"
                    className="-mx-3 flex items-center gap-2 rounded-lg px-3 py-2 text-base font-medium leading-7 text-gray-900 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <ShoppingCartIcon className="h-6 w-6" />
                    Cart
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
