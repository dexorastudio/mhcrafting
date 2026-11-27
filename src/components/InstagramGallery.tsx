import {Instagram} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {BRAND, GALLERY_ITEMS} from '../data/catalog';
import {SafeImage} from './SafeImage';

export function InstagramGallery() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 lg:py-24 bg-[#F8F5F0] border-b border-[#171515]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#96525D] mb-2">
              {BRAND.instagramHandle}
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3.1rem)] font-semibold leading-tight text-[#171515] text-balance">
              Follow Our Craft
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#6B6560] leading-relaxed">
              Discover our latest creations, personalized orders, and handmade inspiration.
            </p>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full border border-[#C9A66B] bg-[#EDE3D5]/45 text-[#171515] text-sm font-medium hover:bg-[#171515] hover:text-[#F8F5F0] hover:border-[#171515] transition-colors duration-200 whitespace-nowrap shrink-0 self-stretch sm:self-start md:self-auto"
          >
            <Instagram className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Follow {BRAND.instagramHandle}</span>
          </a>
        </div>

        {/* Curated 5-Tile Responsive Gallery */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.a
              key={item.id}
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.1}}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-[#EDE3D5] border border-[#171515]/8 shadow-sm ${
                index === 4 ? 'col-span-2 sm:col-span-1 aspect-[16/9] sm:aspect-square' : ''
              }`}
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                width={600}
                height={600}
                fallbackTitle={item.caption}
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171515]/80 via-[#171515]/15 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-4">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#DFC088]">
                  {item.tag}
                </span>
                <p className="font-serif text-sm sm:text-base font-medium text-[#F8F5F0] mt-0.5 leading-snug">
                  {item.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
