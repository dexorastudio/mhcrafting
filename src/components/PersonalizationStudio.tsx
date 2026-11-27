import {Instagram, RotateCcw} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {PEN_COLOR_OPTIONS, PenColorId} from '../data/catalog';

interface PersonalizationStudioProps {
  customName: string;
  selectedColor: PenColorId;
  onChangeName: (name: string) => void;
  onChangeColor: (color: PenColorId) => void;
  onOrderClick: () => void;
}

const SAMPLE_NAMES = ['Zehra', 'Mansoor', 'Kinza', 'Usman'];

export function PersonalizationStudio({
  customName,
  selectedColor,
  onChangeName,
  onChangeColor,
  onOrderClick,
}: PersonalizationStudioProps) {
  const shouldReduceMotion = useReducedMotion();
  const activeStyle =
    PEN_COLOR_OPTIONS.find((item) => item.id === selectedColor) ?? PEN_COLOR_OPTIONS[0];

  const displayName = (customName.trim() || 'YOUR NAME').toUpperCase();
  const nameLen = displayName.length;
  const nameSizeClass =
    nameLen > 12
      ? 'text-[11px] min-[390px]:text-xs sm:text-base tracking-[0.1em]'
      : nameLen > 8
        ? 'text-xs min-[390px]:text-sm sm:text-lg tracking-[0.13em]'
        : 'text-sm min-[390px]:text-base sm:text-xl tracking-[0.16em]';

  return (
    <section
      id="personalize"
      className="py-14 sm:py-20 lg:py-24 bg-[#EDE3D5]/55 border-b border-[#171515]/8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#96525D] mb-2">
            Interactive Preview
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3.8vw,3.25rem)] font-semibold leading-tight text-[#171515] text-balance">
            Make It Uniquely Yours
          </h2>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#6B6560] leading-relaxed">
            Your name. Your favorite color. Your personal touch. Every pen is made to feel special.
          </p>
        </div>

        {/* Interactive Split Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {/* Left: Live Stylized Pen Preview Stage */}
          <motion.div
            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-[#F8F5F0] border border-[#C9A66B]/35 p-4 min-[400px]:p-5 sm:p-8 lg:p-10 shadow-[0_18px_50px_-15px_rgba(23,21,21,0.08)] min-w-0"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#171515]/8 pb-3.5 sm:pb-4">
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#6B6560]">
                  Live Studio Preview
                </p>
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#171515] mt-0.5 truncate">
                  {activeStyle.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onChangeName('Zehra');
                  onChangeColor('black-gold');
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#6B6560] hover:text-[#171515] hover:bg-[#EDE3D5]/70 transition-colors shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Stylized M&H Thread Pen Mockup */}
            <div className="my-6 sm:my-10 lg:my-12 flex flex-col items-center justify-center w-full">
              <div className="relative w-full max-w-2xl py-8 sm:py-10 px-3 sm:px-8 rounded-2xl bg-gradient-to-br from-[#F4EFE7] via-[#FBF9F5] to-[#EAE1D3] border border-[#171515]/6 flex flex-col items-center justify-center overflow-hidden">
                <div className="w-full flex flex-col items-center gap-5 sm:gap-6">
                  {/* Main Thread-Wrapped Pen */}
                  <div
                    className="relative flex items-center w-full max-w-[520px] drop-shadow-[0_12px_16px_rgba(23,21,21,0.2)] transition-all duration-300"
                    aria-label={`Stylized pen preview showing the name ${displayName} in ${activeStyle.label}`}
                  >
                    {/* Chrome Conical Tip */}
                    <div className="flex items-center shrink-0">
                      <div
                        className="w-1.5 sm:w-2.5 h-1 sm:h-1.5 rounded-l-full bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-700"
                        aria-hidden="true"
                      />
                      <div
                        className="w-5 sm:w-9 h-5 sm:h-7"
                        style={{
                          clipPath: 'polygon(0 40%, 100% 8%, 100% 92%, 0 60%)',
                          background:
                            'linear-gradient(180deg, #f4f4f5 0%, #a1a1aa 45%, #52525b 80%, #d4d4d8 100%)',
                        }}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Translucent Ribbed Grip Section */}
                    <div
                      className="relative w-10 min-[390px]:w-14 sm:w-24 h-5 sm:h-7 shrink-0 border-y border-zinc-400/50 overflow-hidden"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(212,212,216,0.5) 55%, rgba(161,161,170,0.65) 100%)',
                      }}
                      aria-hidden="true"
                    >
                      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 sm:h-1.5 bg-zinc-400/60" />
                      <div
                        className="absolute inset-0 opacity-60"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(90deg, transparent 0px, transparent 3px, rgba(82,82,91,0.45) 3px, rgba(82,82,91,0.45) 4.5px)',
                        }}
                      />
                    </div>

                    {/* Thread-Wrapped Personalized Barrel */}
                    <div
                      className="relative flex-1 min-w-0 h-8 sm:h-10 rounded-r-md flex items-center justify-between px-1.5 sm:px-3 overflow-hidden transition-colors duration-300"
                      style={{
                        backgroundColor: activeStyle.barrelBg,
                        backgroundImage: activeStyle.barrelSheen,
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 2.5px)',
                        }}
                      />

                      {/* Left Decorative Thread Stripes */}
                      <div
                        className="relative z-10 flex items-center gap-[1.5px] sm:gap-[2px] h-full py-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        {[0, 1, 2, 3].map((stripe) => (
                          <span
                            key={stripe}
                            className="w-[1px] sm:w-[1.5px] h-full opacity-90"
                            style={{backgroundColor: activeStyle.bandAccentColor}}
                          />
                        ))}
                      </div>

                      {/* Personalized Name on Barrel */}
                      <div className="relative z-10 flex-1 min-w-0 px-1.5 sm:px-2 text-center">
                        <span
                          className={`block font-serif font-semibold italic truncate transition-colors duration-300 ${nameSizeClass}`}
                          style={{
                            color: activeStyle.threadColor,
                            textShadow: '0 1px 2px rgba(0,0,0,0.45)',
                          }}
                        >
                          {displayName}
                        </span>
                      </div>

                      {/* Right Decorative Thread Stripes */}
                      <div
                        className="relative z-10 flex items-center gap-[1.5px] sm:gap-[2px] h-full py-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        {[0, 1, 2, 3].map((stripe) => (
                          <span
                            key={stripe}
                            className="w-[1px] sm:w-[1.5px] h-full opacity-90"
                            style={{backgroundColor: activeStyle.bandAccentColor}}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Matching Thread-Wrapped Pen Cap */}
                  <div className="flex items-center justify-center w-full max-w-[520px] sm:pl-10">
                    <div
                      className="relative w-32 sm:w-44 h-7 sm:h-8 rounded-sm flex items-center justify-between px-2 overflow-visible drop-shadow-[0_10px_14px_rgba(23,21,21,0.18)] transition-colors duration-300"
                      style={{
                        backgroundColor: activeStyle.barrelBg,
                        backgroundImage: activeStyle.barrelSheen,
                      }}
                    >
                      <div className="flex items-center gap-[2px] h-full" aria-hidden="true">
                        {[0, 1, 2].map((s) => (
                          <span
                            key={s}
                            className="w-[1.5px] h-full opacity-85"
                            style={{backgroundColor: activeStyle.bandAccentColor}}
                          />
                        ))}
                      </div>

                      <div
                        className="h-full w-12 sm:w-16 opacity-80"
                        style={{
                          backgroundImage: `repeating-linear-gradient(90deg, ${activeStyle.capAccentColor} 0px, ${activeStyle.capAccentColor} 2px, transparent 2px, transparent 5px)`,
                        }}
                        aria-hidden="true"
                      />

                      <div className="flex items-center gap-[2px] h-full" aria-hidden="true">
                        {[0, 1, 2].map((s) => (
                          <span
                            key={s}
                            className="w-[1.5px] h-full opacity-85"
                            style={{backgroundColor: activeStyle.bandAccentColor}}
                          />
                        ))}
                      </div>

                      {/* Metallic Pocket Clip + Optional Pearl Detail */}
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-1.5 right-3 w-20 sm:w-24 h-2.5 rounded-full bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-400 border border-zinc-400/50 shadow-sm flex items-center justify-end pr-1.5"
                      >
                        {activeStyle.hasPearlClip && (
                          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-white via-[#F5EFE6] to-[#D6CFC5] border border-black/15 shadow-xs" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Honest Preview Disclaimer */}
            <p className="text-xs text-[#6B6560] leading-relaxed border-t border-[#171515]/8 pt-4">
              Visual preview only — each personalized thread pen is crafted individually by hand, so
              thread texture and lettering arrangement will carry authentic artisanal character.
            </p>
          </motion.div>

          {/* Right: Customization Controls */}
          <motion.div
            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-[#F8F5F0] border border-[#171515]/8 p-4 min-[400px]:p-5 sm:p-8 shadow-[0_12px_36px_-15px_rgba(23,21,21,0.06)] min-w-0"
          >
            <div className="space-y-6 sm:space-y-7">
              {/* Step 1: Enter Name */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="custom-pen-name-input"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#171515]"
                  >
                    1. Enter Desired Name
                  </label>
                  <span className="text-xs tabular-nums text-[#6B6560]">
                    {customName.length}/16
                  </span>
                </div>
                <input
                  id="custom-pen-name-input"
                  type="text"
                  maxLength={16}
                  value={customName}
                  onChange={(e) => onChangeName(e.target.value)}
                  placeholder="Type a name (e.g., Zehra)"
                  className="w-full min-h-[46px] px-4 py-3 rounded-2xl bg-white border border-[#171515]/15 text-base text-[#171515] placeholder:text-[#6B6560]/60 focus:border-[#B76E79] focus:outline-none transition-colors"
                />

                {/* Quick Example Names */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#6B6560]">Try:</span>
                  {SAMPLE_NAMES.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => onChangeName(sample)}
                      className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        customName.toLowerCase() === sample.toLowerCase()
                          ? 'bg-[#171515] text-[#F8F5F0]'
                          : 'bg-[#EDE3D5]/70 text-[#171515]/80 hover:bg-[#EDE3D5]'
                      }`}
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Select Color Style */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#171515] mb-3">
                  2. Select Pen Color
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {PEN_COLOR_OPTIONS.map((option) => {
                    const isSelected = selectedColor === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => onChangeColor(option.id)}
                        aria-pressed={isSelected}
                        className={`min-h-[58px] flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-white border-[#B76E79] shadow-[0_6px_18px_rgba(183,110,121,0.14)]'
                            : 'bg-[#EDE3D5]/35 border-[#171515]/8 hover:bg-white/80 hover:border-[#C9A66B]/60'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-8 h-8 rounded-full shrink-0 border-2 shadow-inner"
                          style={{
                            backgroundColor: option.swatchHex,
                            borderColor: option.swatchRingHex,
                          }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#171515] truncate">
                            {option.label}
                          </p>
                          <p className="text-xs text-[#6B6560] line-clamp-1 mt-0.5">
                            {option.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Action */}
            <div className="mt-7 sm:mt-8 pt-5 sm:pt-6 border-t border-[#171515]/8">
              <button
                type="button"
                onClick={onOrderClick}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full bg-[#171515] text-[#F8F5F0] text-sm font-medium tracking-wide hover:bg-[#B76E79] transition-colors duration-200 shadow-[0_10px_24px_rgba(23,21,21,0.14)] cursor-pointer"
              >
                <Instagram className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>Order My Personalized Pen</span>
              </button>
              <p className="mt-3 text-center text-xs text-[#6B6560]">
                Opens your custom summary ready to send via Instagram DM.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
