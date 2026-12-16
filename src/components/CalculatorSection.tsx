import { useState } from 'react';
import { AnimatedCurrency, CallToActionButton, RevealBlock, RevealHeadline } from './MotionPrimitives';

export function CalculatorSection() {
  const [monthlyLeads, setMonthlyLeads] = useState(20);
  const [missedPercent, setMissedPercent] = useState(30);
  const [averageBill, setAverageBill] = useState(50000);

  const missedLeadsPerMonth = (monthlyLeads * missedPercent) / 100;
  const lostPerMonth = Math.round(missedLeadsPerMonth * averageBill);
  const lostPerYear = lostPerMonth * 12;

  const formattedBill = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(averageBill);

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-[#F4F2EC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#0F2A22]/70 mb-3">
            Calculator
          </p>
          <RevealHeadline
            as="h2"
            text="What missed leads cost you"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] text-[#0F2A22]"
          />
        </div>

        <RevealBlock>
          <div className="bg-white rounded-[24px] p-6 sm:p-10 lg:p-12 border border-[#0F2A22]/8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Sliders */}
            <div className="lg:col-span-6 space-y-7">
              <p className="text-sm font-bold text-[#0F2A22] uppercase tracking-wider">
                Your numbers
              </p>

              {/* Slider 1 */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <label
                    htmlFor="slider-leads"
                    className="text-sm sm:text-base font-semibold text-[#0F2A22]"
                  >
                    Inquiries a month
                  </label>
                  <span className="text-lg font-bold text-[#0F2A22] tabular-nums">
                    {monthlyLeads}
                  </span>
                </div>
                <input
                  id="slider-leads"
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={monthlyLeads}
                  onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                  className="relay-slider"
                />
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <label
                    htmlFor="slider-missed"
                    className="text-sm sm:text-base font-semibold text-[#0F2A22]"
                  >
                    Share who slip away before a call
                  </label>
                  <span className="text-lg font-bold text-[#0F2A22] tabular-nums">
                    {missedPercent}%
                  </span>
                </div>
                <input
                  id="slider-missed"
                  type="range"
                  min={10}
                  max={80}
                  step={5}
                  value={missedPercent}
                  onChange={(e) => setMissedPercent(Number(e.target.value))}
                  className="relay-slider"
                />
              </div>

              {/* Slider 3 */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <label
                    htmlFor="slider-bill"
                    className="text-sm sm:text-base font-semibold text-[#0F2A22]"
                  >
                    Average client project value
                  </label>
                  <span className="text-lg font-bold text-[#0F2A22] tabular-nums">
                    {formattedBill}
                  </span>
                </div>
                <input
                  id="slider-bill"
                  type="range"
                  min={15000}
                  max={300000}
                  step={5000}
                  value={averageBill}
                  onChange={(e) => setAverageBill(Number(e.target.value))}
                  className="relay-slider"
                />
              </div>
            </div>

            {/* Live Totals Output */}
            <div className="lg:col-span-6 bg-[#0F2A22] text-[#F4F2EC] rounded-[24px] p-7 sm:p-9 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-[#F4F2EC]/75 mb-1">
                    Estimated value lost a month
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold text-[#C8F26B] tracking-tight break-words">
                    <AnimatedCurrency value={lostPerMonth} />
                  </p>
                </div>

                <div className="pt-5 border-t border-[#183D32]">
                  <p className="text-sm font-medium text-[#F4F2EC]/75 mb-1">
                    Estimated value lost a year
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold text-[#F4F2EC] tracking-tight break-words">
                    <AnimatedCurrency value={lostPerYear} />
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#183D32] flex flex-col items-start gap-5">
                <p className="text-sm text-[#F4F2EC]/80 leading-relaxed">
                  Your estimate. We go through it on the free audit call.
                </p>
                <CallToActionButton />
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
