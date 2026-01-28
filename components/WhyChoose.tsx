import { SparklesIcon } from '@heroicons/react/24/outline';

// Custom SVG icons
const FishIcon = () => (
  <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12 6.5c3.5 0 6.5 1.5 8.5 3.5-2 2-5 3.5-8.5 3.5S5.5 12 3.5 10c2-2 5-3.5 8.5-3.5zM12 10a2 2 0 100 4 2 2 0 000-4z"
    />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);

const LeafIcon = () => (
  <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M5 21c0-5.523 4.477-10 10-10M15 11c0 5.523-4.477 10-10 10M15 3c5.523 0 10 4.477 10 10-5.523 0-10-4.477-10-10z"
    />
  </svg>
);

const features = [
  {
    name: 'Fresh Catch',
    description: 'Sourced from the seashore daily',
    icon: FishIcon,
  },
  {
    name: 'Handmade',
    description: 'Traditional recipe passed down generations',
    icon: SparklesIcon,
  },
  {
    name: 'No Artificial Preservatives',
    description: 'Store in refrigerator for long life',
    icon: LeafIcon,
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="mb-12 text-center text-2xl font-bold text-primary sm:text-3xl md:text-4xl font-serif">
          Why Choose Seena's?
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.name}
                className="flex flex-col items-center text-center rounded-lg bg-secondary p-6 border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white">
                  <Icon />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-primary">
                  {feature.name}
                </h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
