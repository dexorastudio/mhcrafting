import {Instagram} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {SafeImage} from './SafeImage';

interface FinalCTAProps {
  onStartOrder: () => void;
}

export function FinalCTA({onStartOrder}: FinalCTAProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-x-clip py-16 sm:py-24 lg:py-28 bg-[#171515] text-[#F8F5F0]">
      {/* Subtle Rose-Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[560px] h-[220px] sm:h-[280px] rounded-full bg-[#B76E79]/15 blur-3xl"
      />

      <motion.div
        initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 14}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.2}}
        transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Authentic Brand Crest Medallion */}
        <div className="mx-auto mb-6 sm:mb-8 w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-[#C9A66B]/45 shadow-[0_0_40px_rgba(183,110,121,0.2)]">
          <SafeImage
            src="/images/products/mh-logo.jpg"
            alt="M&H Crafting rose-gold monogram emblem"
            width={200}
            height={200}
            fallbackTitle="M&H Crafting"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <h2 className="font-serif text-[clamp(2rem,4.5vw,3.85rem)] font-semibold leading-[1.1] tracking-wide text-[#DF9AA4] text-balance">
          Your Name. Your Style. Your Story.
        </h2>

        <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#EDE3D5]/85 max-w-xl mx-auto leading-relaxed">
          Ready to create something personal? Let&apos;s make your next pen truly yours.
        </p>

        <div className="mt-7 sm:mt-9 flex flex-col items-center gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={onStartOrder}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-4 rounded-full bg-[#B76E79] text-[#F8F5F0] text-sm font-medium tracking-wide hover:bg-[#C9A66B] hover:text-[#171515] transition-colors duration-200 shadow-[0_12px_30px_rgba(183,110,121,0.3)] cursor-pointer"
          >
            <Instagram className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Start Your Custom Order</span>
          </button>

          <p className="text-xs sm:text-sm text-[#EDE3D5]/70 tracking-wide">
            Free to enquire. Personalized with love.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
