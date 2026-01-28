'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MedusaProduct } from '@/lib/medusa';
import { useState } from 'react';

interface ProductCardProps {
  product: MedusaProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [addingToCart, setAddingToCart] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    setAddingToCart(true);
    // TODO: Implement cart functionality
    setTimeout(() => {
      setAddingToCart(false);
      alert('Product added to cart!');
    }, 500);
  };

  const price = product.variants?.[0]?.prices?.[0]?.amount
    ? (product.variants[0].prices[0].amount / 100).toFixed(2)
    : 'N/A';

  return (
    <div className="group rounded-lg bg-white border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
          {product.thumbnail ? (
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="text-sm text-gray-400">No image</span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-lg text-gray-900 mb-2 hover:text-primary transition-colors line-clamp-2">
            {product.title}
          </h3>
        </Link>

        {product.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-primary">₹{price}</p>
          <button
            onClick={handleAddToCart}
            disabled={addingToCart}
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors disabled:opacity-50"
          >
            {addingToCart ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
