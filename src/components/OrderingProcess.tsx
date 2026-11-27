import {motion, useReducedMotion} from 'motion/react';

const STEPS = [
  {
    number: '01',
    label: 'Step 1',
    title: 'Choose Your Style',
    description: 'Explore the available pen colors and designs.',
  },
  {
    number: '02',
    label: 'Step 2',
    title: 'Share Your Name',
    description: 'Send your desired name and customization details through Instagram DM.',
  },
  {
    number: '03',
    label: 'Step 3',
    title: 'Personalized with Love',
    description: 'The brand receives your request and confirms the order details.',
  },
];

export function OrderingProcess() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-14 sm:py-20 bg-[#F8F5F0] border-b border-[#171515]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#96525D] mb-2">
            How to Order
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.85rem)] font-semibold leading-tight text-[#171515] text-balance">
            Three Simple Steps to Something Personal
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl bg-[#EDE3D5]/45 border border-[#C9A66B]/30 p-5 sm:p-7 flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-3.5 sm:pb-4 border-b border-[#171515]/8">
                  <span className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums text-[#C9A66B]">
                    {step.number}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#6B6560]">
                    {step.label}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#171515] mt-4 sm:mt-5">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#6B6560] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
