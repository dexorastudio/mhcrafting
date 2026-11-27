import {useState, useEffect} from 'react';
import {Instagram, Menu, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {BRAND} from '../data/catalog';

interface NavbarProps {
  onOpenOrderModal: () => void;
}

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Shop', href: '#shop'},
  {label: 'Personalize', href: '#personalize'},
  {label: 'Our Story', href: '#story'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar({onOpenOrderModal}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F8F5F0]/95 backdrop-blur-md border-[#171515]/10 shadow-[0_1px_12px_rgba(23,21,21,0.04)]'
          : 'bg-[#F8F5F0]/90 backdrop-blur-sm border-[#171515]/6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-serif text-lg min-[360px]:text-xl sm:text-2xl font-semibold tracking-[0.06em] text-[#171515] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: Desktop Navigation (1024px+) */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1.5 text-sm font-medium text-[#171515]/80 hover:text-[#171515] transition-colors whitespace-nowrap shrink-0 group"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B76E79] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Instagram + Primary CTA + Mobile/Tablet Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit M&H Crafting on Instagram"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C9A66B]/45 text-[#171515] hover:border-[#B76E79] hover:text-[#B76E79] transition-colors shrink-0"
          >
            <Instagram className="w-4 h-4" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={onOpenOrderModal}
            className="hidden md:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[#171515] text-[#F8F5F0] text-xs font-medium tracking-wide hover:bg-[#B76E79] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Order Your Custom Pen
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#171515]/12 text-[#171515] hover:border-[#B76E79] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -8}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="lg:hidden border-t border-[#171515]/10 bg-[#F8F5F0] px-4 sm:px-6 py-5 shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="min-h-[44px] flex items-center px-2 text-base font-medium text-[#171515] hover:text-[#B76E79] border-b border-[#171515]/6 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOrderModal();
                }}
                className="w-full min-h-[44px] py-3 px-5 rounded-full bg-[#171515] text-[#F8F5F0] text-sm font-medium hover:bg-[#B76E79] transition-colors cursor-pointer"
              >
                Order Your Custom Pen
              </button>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-[#C9A66B]/60 text-[#171515] text-sm font-medium hover:border-[#B76E79] hover:text-[#B76E79] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
