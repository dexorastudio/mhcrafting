import {useEffect, useRef, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {BRAND} from '../data/catalog';
import {SafeImage} from './SafeImage';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setEnableParallax(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxActive = enableParallax && !shouldReduceMotion;
  const imageY = useTransform(scrollYProgress, [0, 1], [0, parallaxActive ? 32 : 0]);
  const accentY = useTransform(scrollYProgress, [0, 1], [0, parallaxActive ? -20 : 0]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#F8F5F0] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-24 border-b border-[#171515]/8"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[280px] sm:w-[460px] h-[280px] sm:h-[460px] rounded-full bg-[#EDE3D5]/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-4 sm:left-10 w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-[#B76E79]/8 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <motion.div
            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-center py-1 lg:py-8 min-w-0"
          >
            {/* Unboxed typographic kicker */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-medium tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#96525D] mb-4 sm:mb-5">
              <span>Handmade in {BRAND.location}</span>
              <span aria-hidden="true" className="text-[#C9A66B]">
                ·
              </span>
              <span>Personalized Thread Pens</span>
            </div>

            <h1 className="font-serif text-[clamp(2.15rem,4.5vw,4.35rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-[#171515] text-balance">
              Every Name Deserves
              <br />
              <span className="italic font-medium text-[#96525D]">Something Beautiful.</span>
            </h1>

            {/* Fine animated gold accent rule */}
            <motion.div
              initial={shouldReduceMotion ? {scaleX: 1} : {scaleX: 0}}
              animate={{scaleX: 1}}
              transition={{duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
              className="origin-left mt-5 mb-5 sm:mt-6 sm:mb-6 flex items-center gap-3"
              aria-hidden="true"
            >
              <span className="h-[1px] w-12 sm:w-16 bg-[#C9A66B]" />
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                className="text-[#C9A66B] shrink-0"
              >
                <path
                  d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                  fill="currentColor"
                />
              </svg>
              <span className="h-[1px] w-20 sm:w-28 bg-gradient-to-r from-[#C9A66B] to-transparent" />
            </motion.div>

            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-[#57524E] max-w-xl">
              Handcrafted personalized pens, made with love and designed to make every moment
              memorable.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#personalize"
                className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#171515] text-[#F8F5F0] text-sm font-medium tracking-wide hover:bg-[#B76E79] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(23,21,21,0.12)]"
              >
                <span>Create Your Custom Pen</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              </a>

              <a
                href="#shop"
                className="min-h-[46px] inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-full border border-[#C9A66B]/70 bg-[#EDE3D5]/40 text-[#171515] text-sm font-medium tracking-wide hover:border-[#B76E79] hover:bg-[#EDE3D5]/80 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Explore Our Collection
              </a>
            </div>

            {/* Quiet brand ethos line */}
            <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-[#6B6560] italic font-serif tracking-wide">
              “Handmade Customized Thread Pens — Personalized with love. Your Name, Your Style!”
            </p>
          </motion.div>

          {/* Editorial Product Photography Column */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-w-0">
            <motion.div
              style={{y: accentY}}
              aria-hidden="true"
              className="hidden md:block absolute -top-3 -left-3 w-24 h-24 border-t border-l border-[#C9A66B]/60 rounded-tl-3xl pointer-events-none"
            />
            <motion.div
              style={{y: accentY}}
              aria-hidden="true"
              className="hidden md:block absolute -bottom-3 -right-3 w-24 h-24 border-b border-r border-[#B76E79]/55 rounded-br-3xl pointer-events-none"
            />

            {/* Subtle floating star motif */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="hidden md:block absolute -top-5 right-8 w-16 h-16 text-[#C9A66B]/70 animate-gentle-float pointer-events-none z-10"
              fill="none"
            >
              <path
                d="M60 14L64.5 46.5L97 51L64.5 55.5L60 88L55.5 55.5L23 51L55.5 46.5L60 14Z"
                fill="currentColor"
                opacity="0.28"
              />
              <path
                d="M60 26L62.8 48.2L85 51L62.8 53.8L60 76L57.2 53.8L35 51L57.2 48.2L60 26Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>

            <motion.div
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, scale: 0.98}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
              className="relative w-full aspect-[4/3] sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[500px] rounded-2xl sm:rounded-[28px] overflow-hidden bg-[#EDE3D5] shadow-[0_24px_60px_-15px_rgba(23,21,21,0.14)] border border-[#C9A66B]/30"
            >
              <motion.div style={{y: imageY}} className="w-full h-full">
                <SafeImage
                  src="/images/products/pen-collection-capped.jpg"
                  alt="Four handcrafted personalized thread pens by M&H Crafting in black with gold, royal blue, and rose pink"
                  width={720}
                  height={710}
                  loading="eager"
                  fetchPriority="high"
                  fallbackTitle="M&H Crafting Collection"
                  className="w-full h-full object-cover object-center scale-[1.03]"
                />
              </motion.div>

              {/* Soft vignette caption overlay */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171515]/80 via-[#171515]/30 to-transparent p-4 sm:p-6 lg:p-7">
                <div className="flex items-end justify-between gap-4 text-[#F8F5F0]">
                  <div>
                    <p className="text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#DFC088]">
                      Signature Thread Craft
                    </p>
                    <p className="font-serif text-lg sm:text-xl lg:text-2xl font-medium mt-0.5">
                      Your Name, Woven by Hand
                    </p>
                  </div>
                  <span className="hidden sm:inline-block text-xs text-[#F8F5F0]/85 tracking-wide">
                    {BRAND.instagramHandle}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
