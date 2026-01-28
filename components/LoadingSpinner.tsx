import Image from 'next/image';

export default function LoadingSpinner() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/80 backdrop-blur-sm">
      <div className="relative">
        <div className="animate-pulse-scale">
          <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-accent shadow-2xl">
            <Image
              src="https://images.seenashomely.com/My%20self.webp"
              alt="Loading"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        <style jsx>{`
          @keyframes pulse-scale {
            0%, 100% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.1);
              opacity: 0.8;
            }
          }
          .animate-pulse-scale {
            animation: pulse-scale 2s ease-in-out infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
