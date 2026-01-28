'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="footer" className="bg-primary text-secondary">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-white">
              Seena's Homely Pickles
            </h3>
            <p className="text-sm italic">Goodness Made with Mom's Love.</p>
            <p className="text-sm">
              Authentic Kerala coastal flavors, preserved traditionally.
            </p>
          </div>

          {/* Shop & Explore */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Shop & Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="hover:text-accent transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=fish" className="hover:text-accent transition-colors">
                  Fish Pickles
                </Link>
              </li>
              <li>
                <Link href="/products?category=prawns" className="hover:text-accent transition-colors">
                  Prawns Pickles
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    const storySection = document.getElementById('story');
                    storySection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-accent transition-colors"
                >
                  About Seena
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Locate Seena's Kitchen</h4>
            <div className="space-y-2 text-sm">
              <p>
                <a href="tel:+919745441887" className="hover:text-accent transition-colors">
                  +91 97454 41887
                </a>
              </p>
              <p>
                <a href="mailto:hello@seenashomemily.com" className="hover:text-accent transition-colors">
                  hello@seenashomemily.com
                </a>
              </p>
            </div>

            <div className="pt-4">
              <h5 className="text-sm font-medium text-white mb-2">Join Our Family</h5>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 rounded-md px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-secondary/20 pt-8">
          <p className="text-center text-xs">
            © {new Date().getFullYear()} Seena's Homely Pickles. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
