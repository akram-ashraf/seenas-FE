import Image from 'next/image';

export default function Story() {
  return (
    <section id="story" className="bg-secondary py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr] items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 space-y-4">
            <h2 className="text-2xl font-bold text-primary sm:text-3xl md:text-4xl font-serif mb-6">
              The Taste of Home,<br />The Freshness of the Coast
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                I am Seena. My love for cooking started in my grandmother's kitchen, where patience was the most important ingredient.
              </p>
              <p>
                When my children moved away for work, I started sending them parcels of my special fish pickles to bridge the distance. Living here in Azhikode, Kodungallur, I use only the freshest catch from the nearby seashore to keep the flavors authentic.
              </p>
              <p>
                It all turned into a business when my son called one day: "Umma, my friend tasted your pickle and wants to buy a jar." That single request made me realize people were craving the honest taste of home.
              </p>
              <p>
                With the help of my neighbors, what started as a small batch is now served to over 100 happy customers. Seena's Homely Pickles is my promise to you: Fresh coastal catch and Goodness Made with Mom's Love.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative h-48 w-48 md:h-64 md:w-64 overflow-hidden rounded-full border-4 border-primary shadow-2xl">
              <Image
                src="https://images.seenashomely.com/My%20self.webp"
                alt="Seena - Founder of Seena's Homely Pickles"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
