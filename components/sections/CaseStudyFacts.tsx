import type { ReactNode } from 'react';

export const caseStudyLinkClass =
  'text-[#ec7161] font-medium underline underline-offset-2 hover:text-[#d85f50]';

type Props = {
  industry: string;
  /** Verified delivery time for this project. Omit when the page does not state one. */
  timeline?: string;
  outcome: string;
  /** Contextual sentence that links the matching service page. */
  service: ReactNode;
};

/**
 * Scannable Industry / Timeline / Outcome / service-link block for case studies.
 * Callers must pass only facts already published on the case study. Leave
 * `timeline` unset when no verified duration exists — do not pass a placeholder.
 */
export default function CaseStudyFacts({ industry, timeline, outcome, service }: Props) {
  return (
    <section className="py-8 sm:py-10" style={{ background: '#F5F6F8' }} aria-label="Case study facts">
      <div className="container-page px-4 sm:px-6 lg:px-0">
        <dl
          className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${timeline ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}
        >
          <Fact label="Industry">{industry}</Fact>
          {timeline ? <Fact label="Timeline">{timeline}</Fact> : null}
          <Fact label="Outcome">{outcome}</Fact>
          <Fact label="Service">{service}</Fact>
        </dl>
      </div>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-2 rounded-2xl border border-[#e5e7ec] bg-white p-5 sm:p-6">
      <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#ec7161]">{label}</dt>
      <dd className="text-[15px] font-medium leading-[24px] text-[#0F1112]">{children}</dd>
    </div>
  );
}
