import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { FAQS, TARIFF_PLANS, TESTIMONIALS } from '../data/fleet';

interface PlansAndRulesSectionProps {
  onOpenBooking: () => void;
}

export function PlansAndRulesSection({
  onOpenBooking,
}: PlansAndRulesSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section
      id="rules"
      className="py-14 sm:py-18 bg-white border-t border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Part 1: 3-Column Tariff Plans */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#09090B] [text-wrap:balance]">
              Flexible Tariff Plans &amp; Clear Rules
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Whether you need a weekend SUV from Aarza Square 1 or a 30-day
              corporate car, every booking follows the same transparent billing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TARIFF_PLANS.map((plan, idx) => (
              <div
                key={plan.id}
                className={`rounded-xl p-6 flex flex-col justify-between gap-6 border ${
                  idx === 1
                    ? 'bg-[#09090B] text-white border-[#09090B]'
                    : 'bg-[#FAFAFA] text-[#09090B] border-neutral-200'
                }`}
              >
                <div className="space-y-3">
                  <div
                    className={`text-xs font-medium ${
                      idx === 1 ? 'text-neutral-400' : 'text-neutral-500'
                    }`}
                  >
                    0{idx + 1}. {plan.cadence}
                  </div>
                  <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                  <div className="font-mono text-lg font-semibold text-[#DC2626] tabular-nums">
                    {plan.priceLabel}
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      idx === 1 ? 'text-neutral-300' : 'text-neutral-600'
                    }`}
                  >
                    {plan.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  <ul className="space-y-2 text-xs sm:text-sm">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span
                          className={
                            idx === 1 ? 'text-neutral-200' : 'text-neutral-700'
                          }
                        >
                          {perk}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className={`w-full py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      idx === 1
                        ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white'
                        : 'bg-[#09090B] hover:bg-[#DC2626] text-white'
                    }`}
                  >
                    Book This Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: KYC & Rules FAQ + Customer Proof Adjacent */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-6 border-t border-neutral-200">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#09090B]">
              KYC Documents, Deposit &amp; Delivery Rules
            </h3>

            <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-xl bg-[#FAFAFA]">
              {FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqIndex((prev) =>
                          prev === index ? null : index
                        )
                      }
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-100/70 transition-colors"
                    >
                      <span className="font-display text-sm sm:text-base font-semibold text-[#09090B]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-neutral-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Adjacent Verified Customer Stories */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#09090B]">
              Verified NCR Driver Reviews
            </h3>

            <div className="space-y-4">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="bg-[#FAFAFA] border border-neutral-200 rounded-xl p-5 space-y-3"
                >
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="pt-2 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-semibold text-[#09090B]">
                        {item.author}
                      </span>
                      <span className="mx-1.5 text-neutral-400" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-neutral-500">{item.area}</span>
                    </div>
                    <span className="font-mono text-[#DC2626] font-medium">
                      {item.vehicle}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
