import {ArrowRight} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {SafeImage} from './SafeImage';

export function GiftSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[#EDE3D5]/75 border-b border-[#171515]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl sm:rounded-[32px] bg-gradient-to-br from-[#F8F5F0] via-[#F4ECE0] to-[#E6D7C3] border border-[#C9A66B]/45 p-5 min-[400px]:p-6 sm:p-10 lg:p-14 shadow-[0_24px_60px_-18px_rgba(23,21,21,0.1)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center">
            {/* Gift Copy */}
            <motion.div
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-5 min-w-0"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#96525D] mb-2">
                Meaningful Keepsakes
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3.1rem)] font-semibold leading-tight text-[#171515] text-balance">
                Small Details. Meaningful Gifts.
              </h2>

              <div className="mt-4 mb-4 sm:mt-5 sm:mb-5 h-[1px] w-20 bg-[#C9A66B]" aria-hidden="true" />

              <p className="text-sm sm:text-base text-[#57524E] leading-relaxed">
                Celebrate birthdays, friendships, special moments, and everyday memories with a
                personalized pen made just for someone special.
              </p>

              <div className="mt-6 sm:mt-8">
                <a
                  href="#personalize"
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#171515] text-[#F8F5F0] text-sm font-medium tracking-wide hover:bg-[#B76E79] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Find Your Perfect Gift</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                </a>
              </div>
            </motion.div>

            {/* Presentation Gift Box Photo */}
            <motion.div
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, scale: 0.98}}
              whileInView={{opacity: 1, scale: 1}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-7 min-w-0"
            >
              <div className="relative aspect-[4/3] w-full rounded-xl sm:rounded-2xl overflow-hidden border border-[#C9A66B]/40 shadow-[0_18px_40px_-14px_rgba(23,21,21,0.16)] bg-[#DFD2C0]">
                <SafeImage
                  src="/images/products/pen-gift-box.jpg"
                  alt="Black and champagne gold personalized thread pen reading Mansoor presented inside an ivory and kraft gift box on warm wood"
                  width={720}
                  height={540}
                  fallbackTitle="M&H Gift Presentation"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
