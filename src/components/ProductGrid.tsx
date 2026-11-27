import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {PenColorId, ProductFilter, PRODUCTS} from '../data/catalog';
import {SafeImage} from './SafeImage';

interface ProductGridProps {
  onSelectForPersonalization: (color: PenColorId) => void;
}

const FILTER_TABS: {id: ProductFilter; label: string}[] = [
  {id: 'all', label: 'All Styles'},
  {id: 'signature', label: 'Signature Pens'},
  {id: 'gift', label: 'Gift Editions'},
];

export function ProductGrid({onSelectForPersonalization}: ProductGridProps) {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('all');
  const shouldReduceMotion = useReducedMotion();

  const visibleProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.filterGroup === activeFilter);

  return (
    <section
      id="shop"
      className="py-14 sm:py-20 lg:py-24 bg-[#F8F5F0] border-b border-[#171515]/8"
    >
      <div className="max-w-7xl mx-auto px-3.5 min-[360px]:px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#96525D] mb-2">
              The Collection
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3.1rem)] font-semibold leading-tight text-[#171515] text-balance">
              Crafted Just for You
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#6B6560] leading-relaxed">
              Personalized pens that turn everyday writing into something special.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filter pen styles"
            className="flex flex-wrap items-center justify-center sm:inline-flex gap-1 p-1 rounded-2xl sm:rounded-full bg-[#EDE3D5]/75 border border-[#C9A66B]/25 self-stretch sm:self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  aria-pressed={isActive}
                  className={`flex-1 sm:flex-initial min-h-[40px] px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#171515] text-[#F8F5F0] shadow-sm'
                      : 'text-[#6B6560] hover:text-[#171515]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1-Col on 320px, 2-Col on 360px-1023px, 3-Col on 1024px+ */}
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 gap-3.5 min-[400px]:gap-4 sm:gap-6 lg:gap-8">
          {visibleProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.1}}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col rounded-2xl bg-[#EDE3D5]/45 border border-[#171515]/6 overflow-hidden shadow-[0_6px_24px_rgba(23,21,21,0.04)] hover:shadow-[0_16px_38px_rgba(23,21,21,0.09)] transition-all duration-300 hover:-translate-y-0.5 min-w-0"
            >
              {/* Uniform Square Image Slot */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#EDE3D5]">
                <SafeImage
                  src={product.image}
                  alt={product.alt}
                  width={600}
                  height={600}
                  fallbackTitle={product.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                    product.id === 'personalized-gift-set' ? 'object-[25%_center]' : 'object-center'
                  }`}
                />
              </div>

              {/* Card Details */}
              <div className="flex flex-col flex-1 justify-between p-3 min-[400px]:p-4 sm:p-5 lg:p-6 min-w-0">
                <div className="min-w-0">
                  <p className="text-[10px] min-[400px]:text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#96525D] truncate">
                    {product.categoryLabel}
                  </p>
                  <h3 className="font-serif text-base min-[400px]:text-lg sm:text-xl lg:text-2xl font-semibold text-[#171515] mt-1 leading-snug break-words">
                    {product.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#6B6560] leading-relaxed line-clamp-3">
                    {product.description}
                  </p>
                </div>

                <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-[#171515]/8">
                  <button
                    type="button"
                    onClick={() => onSelectForPersonalization(product.recommendedColor)}
                    className="w-full min-h-[42px] sm:min-h-[44px] inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-2 rounded-full border border-[#171515]/15 bg-[#F8F5F0] text-[#171515] text-[11px] min-[400px]:text-xs sm:text-sm font-medium hover:bg-[#171515] hover:text-[#F8F5F0] hover:border-[#171515] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                  >
                    <span className="truncate">Personalize Yours</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Quiet Availability & Custom Note */}
        <p className="mt-8 text-center text-xs sm:text-sm text-[#6B6560] max-w-2xl mx-auto">
          Each style is handcrafted to order in Karachi. Custom color pairings and name requests can
          be confirmed directly via Instagram DM.
        </p>
      </div>
    </section>
  );
}
