import SectionBadge from '@/components/ui/SectionBadge';
type ComplianceCard = {
  icon: string;
  name: string;
  status: string;
};

const cards: ComplianceCard[] = [
  { icon: '/site-images/saas-dev/tc-badge.svg',    name: 'GDPR',             status: 'Live · DPA available' },
  { icon: '/site-images/saas-dev/tc-heart.svg',    name: 'HIPAA',            status: 'Ready · BAA on request' },
  { icon: '/site-images/saas-dev/tc-shield.svg',   name: 'SOC 2 Type I',     status: 'In progress · Q3 2026' },
  { icon: '/site-images/saas-dev/tc-todo.svg',     name: 'ISO 27001',        status: 'Roadmap · 2026' },
  { icon: '/site-images/saas-dev/tc-payment.svg',  name: 'PCI DSS',          status: 'Ready · Stripe SAQ-A' },
  { icon: '/site-images/saas-dev/tc-globe.svg',    name: 'UAE DIFC',         status: 'DIFC/ADGM-compliant' },
  { icon: '/site-images/saas-dev/tc-database.svg', name: 'KSA PDPL',         status: 'Data-residency in-Kingdom' },
  { icon: '/site-images/saas-dev/tc-clock.svg',    name: 'EU Data Residency',status: 'Frankfurt / Dublin regions' },
];

function ComplianceItem({ icon, name, status }: ComplianceCard) {
  return (
    <div className="bg-[#f5f6f8] rounded-[8px] p-6 flex items-start gap-4 h-[106px]">
      <div
        className="flex items-center justify-center rounded-[24px] flex-shrink-0 border border-[#bababa]"
        style={{ width: 48, height: 48, background: '#f5ebda' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async" src={icon} alt="" width={28} height={28} className="object-contain" />
      </div>
      <div className="flex flex-col gap-[6px]">
        <p className="text-black font-semibold" style={{ fontSize: 20, lineHeight: '28px' }}>{name}</p>
        <p className="text-[#2f2f2f] font-normal" style={{ fontSize: 16, lineHeight: '24px' }}>{status}</p>
      </div>
    </div>
  );
}

export default function TrustCompliance() {
  const rows = [cards.slice(0, 4), cards.slice(4, 8)];

  return (
    <section className="py-14 sm:py-20 lg:py-[120px] bg-white">
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14 lg:gap-[72px] items-center">
        <div className="flex flex-col items-center gap-4 text-center max-w-[621px]">
          <SectionBadge>Trust &amp; Compliance</SectionBadge>
          <div className="flex flex-col gap-4 items-center">
            <h2 className="text-[#0f1112] font-semibold text-[26px] leading-[34px] sm:text-[34px] sm:leading-[42px] lg:text-[44px] lg:leading-[52px]">
              Secure Web Apps for Your Users and Your Data
            </h2>
            <p className="text-[#484848] font-normal" style={{ fontSize: 16, lineHeight: '24px', maxWidth: 611 }}>
              Client portals and internal tools hold customer records, contracts and staff data. We plan role-based access,
              audit logs and a GDPR Data Processing Agreement into every custom web app from the first sprint.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 w-full">
          {rows.map((row, ri) => (
            <div key={ri} className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {row.map((card, ci) => (
                <ComplianceItem key={`${ri}-${ci}`} {...card} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
