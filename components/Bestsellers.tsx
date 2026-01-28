'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MedusaProduct } from '@/lib/medusa';
import { useState } from 'react';

interface BestsellersProps {
  products: MedusaProduct[];
}

export default function Bestsellers({ products }: BestsellersProps) {
  const [addingToCart, setAddingToCart] = useState<string | null>(null);

  const handleAddToCart = async (productId: string) => {
    setAddingToCart(productId);
    // TODO: Implement cart functionality
    setTimeout(() => {
      setAddingToCart(null);
      alert('Product added to cart!');
    }, 500);
  };

  const displayProducts = products.slice(0, 6);

  if (displayProducts.length === 0) {
    return (
      <section className="bg-secondary py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-primary sm:text-3xl md:text-4xl font-serif">
            The Bestsellers
          </h2>
          <p className="text-center text-gray-600">Products coming soon...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-secondary py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="mb-8 text-center text-2xl font-bold text-primary sm:text-3xl md:text-4xl font-serif">
          The Bestsellers
        </h2>

        {/* Vertical Scrollable Container - Mobile */}
        <div className="md:hidden">
          <div className="flex flex-col gap-4 overflow-y-auto snap-y snap-mandatory max-h-[500px] scrollbar-hide">
            {displayProducts.map((product) => (
              <div
                key={product.id}
                className="snap-start flex-shrink-0 flex items-center gap-4 rounded-lg bg-white p-4 shadow-md border border-gray-200"
              >
                <Link href={`/products/${product.id}`} className="relative h-20 w-20 flex-shrink-0">
                  {product.thumbnail ? (
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      fill
                      className="rounded-md object-cover"
                    />
                  ) : (
                    <div className="h-full w-full rounded-md bg-gray-200 flex items-center justify-center">
                      <span className="text-xs text-gray-400">No image</span>
                    </div>
                  )}
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-semibold text-gray-900 truncate">{product.title}</h3>
                  </Link>
                  <p className="text-sm font-bold text-primary">
                    ₹{product.variants?.[0]?.prices?.[0]?.amount ? (product.variants[0].prices[0].amount / 100).toFixed(2) : 'N/A'}
                  </p>
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    disabled={addingToCart === product.id}
                    className="mt-2 rounded-md bg-accent px-3 py-1 text-sm font-medium text-white hover:bg-accent/90 transition-colors disabled:opacity-50"
                  >
                    {addingToCart === product.id ? 'Adding...' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grid Layout - Desktop */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProducts.map((product) => (
            <div
              key={product.id}
              className="group rounded-lg bg-white p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <Link href={`/products/${product.id}`} className="block mb-4">
                <div className="relative aspect-square w-full overflow-hidden rounded-md">
                  {product.thumbnail ? (
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                      <span className="text-sm text-gray-400">No image</span>
                    </div>
                  )}
                </div>
              </Link>
              <Link href={`/products/${product.id}`}>
                <h3 className="font-semibold text-lg text-gray-900 mb-2 hover:text-primary transition-colors">
                  {product.title}
                </h3>
              </Link>
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-primary">
                  ₹{product.variants?.[0]?.prices?.[0]?.amount ? (product.variants[0].prices[0].amount / 100).toFixed(2) : 'N/A'}
                </p>
                <button
                  onClick={() => handleAddToCart(product.id)}
                  disabled={addingToCart === product.id}
                  className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors disabled:opacity-50"
                >
                  {addingToCart === product.id ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
