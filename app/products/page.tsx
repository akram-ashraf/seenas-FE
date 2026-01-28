import { fetchProducts } from '@/lib/medusa';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';

// Make page dynamic
export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
  const products = await fetchProducts();

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary font-serif mb-2">
              All Products
            </h1>
            <p className="text-gray-600">
              Discover our authentic Kerala pickles, made with love and fresh coastal catch.
            </p>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No products available at the moment.</p>
              <p className="text-gray-500 text-sm mt-2">Please check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
