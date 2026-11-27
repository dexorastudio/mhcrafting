import {Gift, HeartHandshake, Sparkles} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {SafeImage} from './SafeImage';

const CRAFT_PILLARS = [
  {
    icon: Sparkles,
    title: 'Handcrafted',
    description: 'Every piece is carefully customized by hand.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalized',
    description: 'Your name, your style, your unique touch.',
  },
  {
    icon: Gift,
    title: 'Made for Gifting',
    description: 'A thoughtful way to make someone smile.',
  },
];

export function CraftsmanshipSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="story"
      className="py-14 sm:py-20 lg:py-24 bg-[#F8F5F0] border-b border-[#171515]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-stretch">
          {/* Close-Up Authentic Product Photography */}
          <motion.div
            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-auto lg:h-full lg:min-h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#EDE3D5] border border-[#C9A66B]/30 shadow-[0_20px_50px_-15px_rgba(23,21,21,0.1)]">
              <SafeImage
                src="/images/products/pen-collection-uncapped.jpg"
                alt="Close-up view of four handmade customized thread pens uncapped on marble by M&H Crafting"
                width={720}
                height={704}
                fallbackTitle="M&H Crafting Artisanship"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>

          {/* Editorial Storytelling & Pillars */}
          <motion.div
            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-center py-1 sm:py-2 min-w-0"
          >
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#96525D] mb-2">
              Our Story
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3.1rem)] font-semibold leading-tight text-[#171515] text-balance">
              Made by Hand. Personalized with Love.
            </h2>

            <p className="mt-3.5 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#57524E] leading-relaxed">
              At M&amp;H Crafting, every pen is more than a writing accessory. It&apos;s a little
              piece of creativity, carefully handcrafted and personalized to make someone feel
              special.
            </p>

            {/* Three Craft Pillars separated by quiet hairline dividers */}
            <div className="mt-7 sm:mt-8 divide-y divide-[#171515]/10 border-t border-b border-[#171515]/10">
              {CRAFT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="py-4 sm:py-5 flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#EDE3D5] border border-[#C9A66B]/40 flex items-center justify-center shrink-0 text-[#96525D]">
                      <Icon className="w-4 h-4" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#171515]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-[#6B6560] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
