import { fetchProducts } from '@/lib/medusa';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Bestsellers from '@/components/Bestsellers';
import WhyChoose from '@/components/WhyChoose';
import Story from '@/components/Story';
import Footer from '@/components/Footer';

// Make page dynamic
export const dynamic = 'force-dynamic';

export default async function Home() {
  // Fetch products from Medusa backend
  const products = await fetchProducts();

  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Bestsellers products={products} />
      <WhyChoose />
      <Story />
      <Footer />
    </main>
  );
}
