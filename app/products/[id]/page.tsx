'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LoadingSpinner from '@/components/LoadingSpinner';
import { fetchProduct, MedusaProduct } from '@/lib/medusa';
import { MinusIcon, PlusIcon } from '@heroicons/react/24/outline';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;

  const [product, setProduct] = useState<MedusaProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    async function loadProduct() {
      const data = await fetchProduct(productId);
      setProduct(data);
      setLoading(false);
    }
    loadProduct();
  }, [productId]);

  const handleAddToCart = async () => {
    setAddingToCart(true);
    // TODO: Implement cart functionality
    setTimeout(() => {
      setAddingToCart(false);
      alert(`Added ${quantity} item(s) to cart!`);
    }, 500);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!product) {
    return (
      <main className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center bg-white">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <Link href="/products" className="text-accent hover:underline">
              Back to Products
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const images = product.images && product.images.length > 0
    ? product.images
    : product.thumbnail
    ? [{ id: 'thumbnail', url: product.thumbnail }]
    : [];

  const price = product.variants?.[0]?.prices?.[0]?.amount
    ? (product.variants[0].prices[0].amount / 100).toFixed(2)
    : 'N/A';

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 bg-white py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm">
            <ol className="flex items-center space-x-2 text-gray-500">
              <li>
                <Link href="/" className="hover:text-primary">Home</Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/products" className="hover:text-primary">Products</Link>
              </li>
              <li>/</li>
              <li className="text-gray-900">{product.title}</li>
            </ol>
          </nav>

          {/* Product Content */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                {images.length > 0 ? (
                  <Image
                    src={images[selectedImage].url}
                    alt={product.title}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="text-gray-400">No image</span>
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {images.map((image, index) => (
                    <button
                      key={image.id}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-square overflow-hidden rounded-md border-2 transition-colors ${
                        selectedImage === index ? 'border-primary' : 'border-gray-200'
                      }`}
                    >
                      <Image
                        src={image.url}
                        alt={`${product.title} - ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 font-serif mb-2">
                  {product.title}
                </h1>
                <p className="text-2xl font-bold text-primary">₹{price}</p>
              </div>

              {product.description && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
                  <p className="text-gray-700 leading-relaxed">{product.description}</p>
                </div>
              )}

              {/* Quantity Selector */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-50"
                    aria-label="Decrease quantity"
                  >
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-50"
                    aria-label="Increase quantity"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="w-full rounded-lg bg-accent px-6 py-3 text-base font-medium text-white hover:bg-accent/90 transition-colors disabled:opacity-50"
              >
                {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
              </button>

              {/* Product Features */}
              <div className="border-t pt-6 space-y-3 text-sm text-gray-600">
                <div className="flex items-start gap-2">
                  <span className="text-primary">✓</span>
                  <span>Fresh coastal catch</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary">✓</span>
                  <span>Traditional Kerala recipe</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary">✓</span>
                  <span>No artificial preservatives</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary">✓</span>
                  <span>Store in refrigerator</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
