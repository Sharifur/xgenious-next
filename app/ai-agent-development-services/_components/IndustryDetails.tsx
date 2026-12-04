// Industry content folded in from the retired /ai-agents-for-* pages (merged into
// /ai-agent-development-services; those URLs now 308-redirect here).
type IndustryDetail = {
  id: string;
  industry: string;
  summary: string;
  agents: { title: string; desc: string }[];
  strengths: string[];
};

const INDUSTRY_DETAILS: IndustryDetail[] = [
  {
    id: "industry-ecommerce",
    industry: "E-Commerce",
    summary: "For e-commerce brands who are leaving revenue on the table with generic automations. Agents that know your catalogue, your customers, and your margin targets.",
    agents: [
      { title: "Cart Recovery Agent", desc: "Detects abandoned carts and sends personalised recovery sequences across email, SMS, and WhatsApp — with dynamic discount logic based on cart value, customer tier, and margin rules you define." },
      { title: "Customer Support Agent", desc: "Handles order status, returns, product questions, and size/fit queries using your catalogue, order management system, and return policy. Resolves autonomously. Escalates only what it cannot handle." },
      { title: "Personalisation Agent", desc: "Analyses purchase history, browse behaviour, and product affinity to surface hyper-relevant recommendations in email, on-site, and in post-purchase flows — dynamically updated as behaviour changes." },
      { title: "Inventory Alert Agent", desc: "Monitors stock levels, detects low-inventory risk on high-velocity SKUs, and automatically notifies buyers on waitlists, pauses ad spend on out-of-stock products, and escalates reorder decisions." },
    ],
    strengths: ["Shopify, WooCommerce, and custom platforms", "Margin-aware logic", "Omnichannel by default"],
  },
  {
    id: "industry-saas",
    industry: "SaaS",
    summary: "Built for SaaS teams who need agents that understand product context, user behaviour, and subscription lifecycle — not generic chatbots that forget everything between sessions.",
    agents: [
      { title: "Onboarding Automation Agent", desc: "Guides new users through activation milestones, surfaces relevant features based on their role, and sends personalised nudges when users go idle — all without a single human touch. Connects to your product DB and email tool." },
      { title: "Churn Prevention Agent", desc: "Monitors usage signals, detects at-risk accounts, and triggers personalised outreach — discount offers, check-in calls, feature education — before the cancellation intent shows up in your CRM." },
      { title: "In-App Support Agent", desc: "Handles tier-1 support queries inside your product using RAG over your docs, changelogs, and API reference. Escalates to a human only for billing disputes or account-level issues." },
      { title: "Revenue Expansion Agent", desc: "Identifies expansion opportunities — usage near plan limits, teams with untapped seats, features used heavily by free users — and routes them to sales or triggers automated upgrade prompts." },
    ],
    strengths: ["Knows your product", "Works inside your stack", "Ships in 2–6 weeks"],
  },
  {
    id: "industry-healthcare",
    industry: "Healthcare",
    summary: "For healthcare providers who need to reduce admin burden without compromising patient experience. HIPAA-ready agents that handle the repetitive work so your team can focus on care.",
    agents: [
      { title: "Patient Intake Agent", desc: "Collects patient history, insurance information, symptoms, and consent forms via conversational intake before the appointment — structured and written to your EHR automatically. No paper, no manual data entry." },
      { title: "Appointment Scheduling Agent", desc: "Handles inbound scheduling requests across web chat, SMS, and phone — checks provider availability, books appointments, sends reminders, and manages cancellations and rebooking automatically." },
      { title: "Billing Query Agent", desc: "Answers patient questions about invoices, insurance coverage, payment plans, and billing disputes using your billing system data — resolving 70% of queries without involving your billing team." },
      { title: "Post-Visit Follow-Up Agent", desc: "Sends personalised post-visit instructions, medication reminders, and follow-up appointment prompts — tailored to the visit type and provider notes. Flags non-responses for manual follow-up." },
    ],
    strengths: ["HIPAA-ready by design", "EHR and PMS integrated", "Patients, not prompts"],
  },
  {
    id: "industry-finance",
    industry: "Finance",
    summary: "For fintech teams and financial services firms who need automation that is compliant by design, auditable by default, and fast enough to match client expectations.",
    agents: [
      { title: "KYC Automation Agent", desc: "Collects and verifies identity documents, cross-checks against sanctions and PEP lists, flags anomalies for human review, and writes structured verification records to your compliance system — in minutes, not days." },
      { title: "Fraud Detection Agent", desc: "Monitors transactions in real time against configurable rule sets and ML-derived anomaly baselines, triggers instant alerts on suspicious patterns, and routes flagged cases to your risk team with structured evidence." },
      { title: "Client Onboarding Agent", desc: "Guides new clients through account opening, document submission, risk profiling, and product selection via conversational intake across web chat and email — reducing drop-off at every stage." },
      { title: "Report Generation Agent", desc: "Pulls data from your portfolio management system, applies your standard report templates, and generates client-ready performance reports, regulatory filings, and risk summaries — on schedule or on demand." },
    ],
    strengths: ["Compliance-first architecture", "Air-gapped deployment available", "Human-in-the-loop by default"],
  },
  {
    id: "industry-real-estate",
    industry: "Real Estate",
    summary: "Purpose-built agents for property teams who lose deals because follow-up is too slow and market data takes too long to compile. Your agent works 24/7. Your agents do not.",
    agents: [
      { title: "Lead Qualification Agent", desc: "Responds to every inquiry within 60 seconds, qualifies budget, timeline, and location preferences through conversational intake, and routes hot leads directly to the right agent — via WhatsApp, SMS, or CRM." },
      { title: "Property Matching Agent", desc: "Cross-references buyer preferences against your live inventory and MLS feed, surfaces ranked matches with personalised reasoning, and sends automated alerts when a matching property lists or drops in price." },
      { title: "Market Intelligence Agent", desc: "Pulls comparable sales, days-on-market data, and local price trends from your data sources and formats them into client-ready market reports — on demand, in minutes, not hours." },
      { title: "Listing Follow-Up Agent", desc: "After every viewing, automatically sends follow-up messages, captures feedback, flags interest signals back to your CRM, and schedules second viewings or offer conversations without your agents lifting a finger." },
    ],
    strengths: ["24/7 inquiry handling", "CRM and MLS integrated", "GDPR and data residency ready"],
  },
  {
    id: "industry-education",
    industry: "Education",
    summary: "For edtech platforms and institutions who want to scale support and content delivery without scaling headcount. Agents trained on your curriculum, policies, and tone.",
    agents: [
      { title: "Student Support Agent", desc: "Answers curriculum questions, assignment guidance requests, and policy queries 24/7 — grounded in your course materials, student handbook, and FAQs. Escalates to a tutor only when genuine learning support is needed." },
      { title: "Content Generation Agent", desc: "Produces first drafts of course materials, quiz questions, lesson summaries, and assessments from your syllabus and learning objectives — reviewed and approved by your educators before publishing." },
      { title: "Enrolment and Admissions Agent", desc: "Guides prospective students through course selection, eligibility checks, application requirements, and enrolment steps — via web chat and email, 24/7, without burdening your admissions team." },
      { title: "Progress Monitoring Agent", desc: "Tracks learner engagement metrics, detects students at risk of dropping out, and triggers personalised outreach — encouragement messages, resource recommendations, or tutor check-in requests — before they disengage." },
    ],
    strengths: ["Trained on your curriculum", "LMS integrated", "FERPA and GDPR compliant"],
  },
  {
    id: "industry-logistics",
    industry: "Logistics",
    summary: "For logistics and supply chain teams drowning in exceptions, customer queries, and manual dispatch decisions. Agents that act — not just alert.",
    agents: [
      { title: "Route Optimisation Agent", desc: "Analyses live traffic, delivery windows, vehicle capacity, and driver availability to generate optimised route plans — recalculating in real time when pickups are added, delays occur, or vehicles break down." },
      { title: "Delivery Exception Agent", desc: "Detects failed delivery attempts, address errors, and customs holds in real time — automatically contacts the recipient, gathers resolution instructions, and re-routes the shipment without dispatcher involvement." },
      { title: "Customer Notification Agent", desc: "Sends proactive ETA updates, delivery window confirmations, and exception alerts via SMS, WhatsApp, and email — reducing inbound WISMO queries by giving customers answers before they ask." },
      { title: "Carrier Coordination Agent", desc: "Monitors carrier SLAs, detects at-risk shipments, auto-escalates to backup carriers when primary carriers breach thresholds, and logs all decisions for post-incident review." },
    ],
    strengths: ["TMS and WMS integrated", "Real-time event processing", "Full audit trail"],
  },
  {
    id: "industry-hr-recruiting",
    industry: "HR & Recruiting",
    summary: "For HR teams and recruiting agencies who need to move faster than the competition. Agents that screen CVs, engage candidates, and onboard new hires — without adding headcount.",
    agents: [
      { title: "Resume Screening Agent", desc: "Ingests CVs from your ATS, scores candidates against your defined criteria — skills, experience, location, seniority — and surfaces a ranked shortlist with structured reasoning for each candidate. No keyword matching. Actual evaluation." },
      { title: "Candidate Outreach Agent", desc: "Sends personalised first-contact messages to sourced candidates, handles response triage, answers initial role questions, and books screening calls directly into recruiter calendars — all before a human is involved." },
      { title: "Interview Scheduling Agent", desc: "Coordinates availability across candidates and hiring panels, sends calendar invites, handles reschedule requests, and sends preparation reminders — eliminating the scheduling back-and-forth that kills candidate experience." },
      { title: "Employee Onboarding Agent", desc: "Guides new hires through their first 30 days — sending structured onboarding tasks, answering policy questions, collecting signed documents, and flagging blockers to the HR team when new hires go silent." },
    ],
    strengths: ["ATS integrated", "Bias-aware by design", "GDPR-compliant candidate data handling"],
  },
];

export default function IndustryDetails() {
  return (
    <section id="industries" className="py-14 sm:py-20 lg:py-[120px]" style={{ background: '#070b14' }}>
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14">
        <div className="text-center max-w-[720px] mx-auto flex flex-col gap-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-6 h-[2px] bg-[#ec7161] rounded-full" />
            <span className="text-[#ec7161] text-[14px] font-medium">Industries</span>
          </div>
          <h2 className="font-bold text-white text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[48px] lg:leading-[58px]">
            Custom AI Agents by Industry
          </h2>
          <p className="text-[#9ca3af] text-[14px] sm:text-[16px] leading-6">
            The agents we build most often, grouped by industry. Every agent is scoped to one workflow, connected to your systems, and quoted after a scoping call.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRY_DETAILS.map((ind) => (
            <article
              key={ind.id}
              id={ind.id}
              className="rounded-[20px] p-6 sm:p-8 flex flex-col gap-5"
              style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-white font-semibold text-[20px] leading-[28px] sm:text-[24px] sm:leading-[32px]">
                  AI Agents for {ind.industry}
                </h3>
                <p className="text-[#9ca3af] text-[14px] leading-[22px]">{ind.summary}</p>
              </div>
              <ul className="flex flex-col gap-3">
                {ind.agents.map((a) => (
                  <li key={a.title} className="flex flex-col gap-1">
                    <span className="text-white font-medium text-[15px] leading-[22px]">{a.title}</span>
                    <span className="text-[#9ca3af] text-[13px] leading-[20px]">{a.desc}</span>
                  </li>
                ))}
              </ul>
              {ind.strengths.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                  {ind.strengths.map((s) => (
                    <span
                      key={s}
                      className="text-[12px] leading-[18px] px-3 py-1 rounded-full"
                      style={{ color: '#d1d5db', background: 'rgba(255,255,255,0.05)' }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
