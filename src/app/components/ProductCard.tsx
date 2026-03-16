import { ImageWithFallback } from './pages/ImageWithFallback';

interface ProductCardProps {
  image: string;
  title: string;
  prices: string;
}

export function ProductCard({ image, title, prices }: ProductCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden aspect-[3/4] mb-6 bg-neutral-900">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="text-center px-2">
        <h3 className="text-lg font-light tracking-wide mb-2 text-neutral-200 group-hover:text-[#c9a961] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm font-light text-neutral-500 tracking-wider uppercase">
          {prices}
        </p>
      </div>
    </div>
  );
}