import {useEffect, useState} from 'react';
import {Check, Copy, ExternalLink, Instagram, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {BRAND, PEN_COLOR_OPTIONS, PenColorId} from '../data/catalog';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedName: string;
  selectedColor: PenColorId;
  onChangeName: (name: string) => void;
  onChangeColor: (color: PenColorId) => void;
}

export function OrderModal({
  isOpen,
  onClose,
  selectedName,
  selectedColor,
  onChangeName,
  onChangeColor,
}: OrderModalProps) {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const colorObj =
    PEN_COLOR_OPTIONS.find((c) => c.id === selectedColor) ?? PEN_COLOR_OPTIONS[0];
  const cleanName = selectedName.trim() || 'Your Name';

  const dmMessage = `Assalam-o-Alaikum M&H Crafting! I would like to enquire about a personalized handmade thread pen:\n• Name on Pen: ${cleanName.toUpperCase()}\n• Preferred Style: ${colorObj.label}\nPlease let me know the next steps to confirm my order.`;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(dmMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-[#171515]/60 backdrop-blur-sm"
          />

          {/* Scroll-safe Modal Surface for Short Mobile Viewports */}
          <motion.div
            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 16, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: 12, scale: 0.98}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#F8F5F0] border border-[#C9A66B]/40 p-5 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order dialog"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-11 h-11 rounded-full flex items-center justify-center text-[#6B6560] hover:text-[#171515] hover:bg-[#EDE3D5] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-xs uppercase tracking-[0.16em] text-[#96525D] font-medium pr-10">
              Direct Order via Instagram
            </p>
            <h2
              id="order-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#171515] mt-1 pr-8"
            >
              Send Your Custom Request
            </h2>
            <p className="text-sm text-[#6B6560] mt-2 leading-relaxed">
              Every M&amp;H Crafting pen is personalized by hand. Copy your details below and send
              them in a direct message to{' '}
              <span className="font-medium text-[#171515]">{BRAND.instagramHandle}</span>.
            </p>

            {/* Quick customization fields inside modal */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div>
                <label
                  htmlFor="modal-pen-name"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B6560] mb-1.5"
                >
                  Name on Pen
                </label>
                <input
                  id="modal-pen-name"
                  type="text"
                  maxLength={16}
                  value={selectedName}
                  onChange={(e) => onChangeName(e.target.value)}
                  placeholder="Enter name..."
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#171515]/15 text-sm text-[#171515] focus:border-[#B76E79] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-pen-color"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B6560] mb-1.5"
                >
                  Pen Style
                </label>
                <select
                  id="modal-pen-color"
                  value={selectedColor}
                  onChange={(e) => onChangeColor(e.target.value as PenColorId)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#171515]/15 text-sm text-[#171515] focus:border-[#B76E79] focus:outline-none"
                >
                  {PEN_COLOR_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Pre-formatted DM message preview */}
            <div className="mt-5 rounded-2xl bg-[#EDE3D5]/70 border border-[#C9A66B]/30 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium uppercase tracking-wider text-[#6B6560]">
                  Your Message Preview
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-2 text-xs font-medium text-[#96525D] hover:text-[#171515] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Details</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="whitespace-pre-wrap break-words font-sans text-xs sm:text-sm text-[#171515]/90 leading-relaxed">
                {dmMessage}
              </pre>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#C9A66B] text-[#171515] text-sm font-medium hover:bg-[#EDE3D5] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#96525D]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Details Copied' : 'Copy Message'}</span>
              </button>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCopy}
                className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#171515] text-[#F8F5F0] text-sm font-medium hover:bg-[#B76E79] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>Open {BRAND.instagramHandle}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
