import {Instagram, MapPin} from 'lucide-react';
import {BRAND} from '../data/catalog';

const FOOTER_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Shop', href: '#shop'},
  {label: 'Personalize', href: '#personalize'},
  {label: 'Our Story', href: '#story'},
  {label: 'Contact', href: '#contact'},
];

export function Footer() {
  return (
    <footer className="bg-[#121010] text-[#EDE3D5] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-8 sm:pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-serif text-2xl font-semibold tracking-[0.06em] text-[#F8F5F0] inline-block"
            >
              {BRAND.name}
            </a>
            <p className="mt-2 text-sm text-[#DFC088] font-medium">{BRAND.tagline}</p>
            <p className="mt-3 sm:mt-4 text-sm text-[#EDE3D5]/75 max-w-sm leading-relaxed font-serif italic">
              “{BRAND.footerStatement}”
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EDE3D5]/60 mb-3 sm:mb-4">
              Explore
            </p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-y-1 gap-x-4">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="min-h-[40px] flex items-center text-sm text-[#EDE3D5]/80 hover:text-[#DF9AA4] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Verified Contact & Location */}
          <div className="md:col-span-3 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EDE3D5]/60 mb-3 sm:mb-4">
              Connect
            </p>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] flex items-center gap-2.5 text-sm text-[#EDE3D5]/85 hover:text-[#DF9AA4] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#DF9AA4] shrink-0" strokeWidth={1.75} />
              <span>{BRAND.instagramHandle}</span>
            </a>
            <div className="min-h-[36px] flex items-center gap-2.5 text-sm text-[#EDE3D5]/75">
              <MapPin className="w-4 h-4 text-[#C9A66B] shrink-0" strokeWidth={1.75} />
              <span>{BRAND.location}</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-[#EDE3D5]/60">
          <p>{BRAND.name} — {BRAND.location}</p>
          <p>{BRAND.footerStatement}</p>
        </div>
      </div>
    </footer>
  );
}
