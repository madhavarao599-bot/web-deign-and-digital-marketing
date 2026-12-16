import { AUDIT_CALL_OUTCOMES, SITE } from '../data/siteContent';
import { BrandLogoMark } from './BrandLogo';
import { CallToActionButton, RevealBlock, RevealHeadline } from './MotionPrimitives';

export function FounderAndAuditSection() {
  return (
    <>
      {/* 8. Founder */}
      <section id="founder" className="py-16 sm:py-24 bg-[#F4F2EC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="bg-white rounded-[24px] p-7 sm:p-10 lg:p-12 border border-[#0F2A22]/8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="md:col-span-4 flex justify-center md:justify-start">
                <div className="w-full max-w-[260px] aspect-[4/5] rounded-[24px] bg-[#C8F26B] flex items-center justify-center p-10">
                  <BrandLogoMark className="w-28 h-28" inverted={false} />
                </div>
              </div>

              <div className="md:col-span-8 flex flex-col items-start">
                <p className="text-sm font-semibold text-[#0F2A22]/70 mb-2">
                  Who you work with
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2A22] mb-1.5">
                  {SITE.founderName}
                </h2>
                <p className="text-base font-semibold text-[#0F2A22]/75 mb-5">
                  Founder, {SITE.businessName}
                </p>
                <p className="text-lg text-[#0F2A22]/80 leading-relaxed max-w-2xl mb-8">
                  We help web design and digital marketing agencies in {SITE.city} answer every new lead on WhatsApp and book discovery calls while your team stays focused on builds.
                </p>
                <CallToActionButton label={`Book a free call with ${SITE.founderFirstName}`} />
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 9. Free audit call */}
      <section id="audit-call" className="py-16 sm:py-24 bg-[#0F2A22] text-[#F4F2EC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-semibold text-[#C8F26B] mb-3">
              Free audit call
            </p>
            <RevealHeadline
              as="h2"
              text="Get your AI growth plan in a free 1:1 call"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] text-[#F4F2EC]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {AUDIT_CALL_OUTCOMES.map((item, index) => (
              <RevealBlock key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-[24px] bg-[#183D32] border border-[#245547] p-7 sm:p-8 flex flex-col">
                  <span className="inline-flex w-9 h-9 rounded-xl bg-[#C8F26B] text-[#0F2A22] font-[family-name:var(--font-display)] text-sm font-bold items-center justify-center mb-5 tabular-nums">
                    0{index + 1}
                  </span>
                  <h3 className="text-xl font-bold text-[#F4F2EC] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-base text-[#F4F2EC]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>

          <CallToActionButton />
        </div>
      </section>
    </>
  );
}
