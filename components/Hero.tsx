import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-[500px] md:h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(46, 79, 47, 0.7), rgba(46, 79, 47, 0.7)), url('https://images.seenashomely.com/hero-bg.jpg')`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 text-center lg:px-8">
        <h1 className="mb-4 text-3xl font-bold text-secondary sm:text-5xl md:text-6xl font-serif">
          Goodness Made with Mom's Love
        </h1>
        <p className="mb-8 max-w-2xl text-base text-secondary/90 sm:text-lg md:text-xl">
          Authentic Kerala Fish & Prawns Pickle.<br />
          Fresh from coast to your table.
        </p>
        <Link
          href="/products"
          className="rounded-lg bg-accent px-8 py-3 text-base font-medium text-white hover:bg-accent/90 transition-all hover:scale-105 shadow-lg"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
