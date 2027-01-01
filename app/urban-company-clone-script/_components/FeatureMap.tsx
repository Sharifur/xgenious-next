const ROWS: {
  feature: string;
  meaning: string;
  value: string;
  kind: 'yes' | 'no' | 'roadmap';
}[] = [
  {
    feature: 'Service catalogue with fixed prices and add-ons',
    meaning: 'Customers pick a named service at a set price, then add extras such as extra rooms or materials.',
    value: 'Yes',
    kind: 'yes',
  },
  {
    feature: 'Book several services in one checkout',
    meaning: 'A household can book more than one service in a single cart instead of placing separate orders.',
    value: 'Yes — cart booking',
    kind: 'yes',
  },
  {
    feature: 'Pick a time slot / preferred professional',
    meaning: 'The customer chooses when the job happens and, if they want, which professional they prefer.',
    value: 'Yes — time slots, preferred staff',
    kind: 'yes',
  },
  {
    feature: 'Verified professionals',
    meaning: 'Professionals submit identity documents and wait for admin approval before they take jobs.',
    value: 'Yes — identity verification + admin approval',
    kind: 'yes',
  },
  {
    feature: 'Ratings and reviews',
    meaning: 'After a job, the customer rates the professional so later bookings can use that history.',
    value: 'Yes',
    kind: 'yes',
  },
  {
    feature: 'In-app chat',
    meaning: 'Customer and professional talk inside the marketplace while the job is being arranged.',
    value: 'Yes — live chat',
    kind: 'yes',
  },
  {
    feature: 'Coupons and offers',
    meaning: 'You can run a launch discount without rewriting the listed service price.',
    value: 'Yes — fixed or percentage coupons',
    kind: 'yes',
  },
  {
    feature: 'Online payments',
    meaning: 'The customer pays in the booking flow; you settle with the professional after commission.',
    value: 'Yes — 19 gateways',
    kind: 'yes',
  },
  {
    feature: 'Provider earnings and withdrawals',
    meaning: 'Professionals see what they earned and request a payout from their wallet.',
    value: 'Yes — provider withdrawals',
    kind: 'yes',
  },
  {
    feature: 'Multi-city areas',
    meaning: 'You start in one city, then add more states, cities and areas from the same admin panel.',
    value: 'Yes — state, city and area lists',
    kind: 'yes',
  },
  {
    feature: 'Admin assigns a provider to a booking',
    meaning: 'Operations staff can place a verified professional on a job when the booking still needs a match.',
    value: 'Yes',
    kind: 'yes',
  },
  {
    feature: 'Commission set per category or per provider',
    meaning: 'Cleaning can carry a different rate from appliance repair, or one professional can have a custom rate.',
    value: 'Yes — platform-wide, per category or per provider',
    kind: 'yes',
  },
  {
    feature: 'Provider withdrawal fee set by admin',
    meaning: 'You can recover payout costs by charging a fee when a professional withdraws earnings.',
    value: 'Yes',
    kind: 'yes',
  },
  {
    feature: 'Paid featured listings',
    meaning: 'Professionals pay to be featured, which is a second revenue line beside commission.',
    value: 'Yes',
    kind: 'yes',
  },
  {
    feature: 'Credits for job offers',
    meaning: 'Professionals spend credits to send offers on posted jobs, so quoting can be a paid action.',
    value: 'Yes',
    kind: 'yes',
  },
  {
    feature: 'Job posts with provider offers',
    meaning: 'For work that cannot be priced from a menu, the customer posts the job and professionals reply with offers.',
    value: 'Yes — offers and cover letters',
    kind: 'yes',
  },
  {
    feature: 'Customer memberships',
    meaning: 'Repeat customers pay a recurring fee for member pricing or other benefits.',
    value: 'Not included',
    kind: 'no',
  },
  {
    feature: 'Selling products to customers or pros',
    meaning: 'The platform sells tools, consumables or home products alongside services.',
    value: 'Not included',
    kind: 'no',
  },
  {
    feature: 'Live tracking of the professional',
    meaning: 'The customer watches the professional travel to the job in real time.',
    value: 'Roadmap',
    kind: 'roadmap',
  },
  {
    feature: 'Staff (serviceman) app',
    meaning: 'A company sends its own staff, who use a separate app from the provider owner.',
    value: 'Roadmap',
    kind: 'roadmap',
  },
  {
    feature: 'Provider subscription plans',
    meaning: 'Professionals pay a recurring plan fee to stay listed or to unlock extra lead volume.',
    value: 'Roadmap',
    kind: 'roadmap',
  },
];

export default function FeatureMap() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container-page px-4 sm:px-6 lg:px-0">
        <h2 className="text-[28px] sm:text-[36px] font-bold text-[#0F1112] leading-tight mb-4">
          Urban Company feature mapping
        </h2>
        <p className="text-[15px] leading-7 text-[#484848] mb-8 max-w-[760px]">
          This table maps Urban Company-style marketplace features to what ProHandy includes today. It describes the model, not Urban Company&apos;s apps or brand.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EC]">
          <table className="w-full min-w-[720px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-[#E5E7EC] bg-[#F8F9FB]">
                <th className="px-4 py-3 font-semibold text-[#6b7280]">Urban Company-style feature</th>
                <th className="px-4 py-3 font-semibold text-[#6b7280]">What it means for your marketplace</th>
                <th className="px-4 py-3 font-semibold text-[#6b7280]">In ProHandy today</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.feature} className="border-b border-[#F3F4F6] last:border-0 align-top">
                  <td className="px-4 py-3 text-[#374151] font-medium">{row.feature}</td>
                  <td className="px-4 py-3 text-[#484848]">{row.meaning}</td>
                  <td
                    className={`px-4 py-3 ${
                      row.kind === 'yes' ? 'text-[#059669]' : row.kind === 'roadmap' ? 'text-[#b45309]' : 'text-[#9ca3af]'
                    }`}
                  >
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-[15px] leading-7 text-[#484848] max-w-[760px]">
          The gaps are deliberate. Customer memberships and selling products to customers or professionals are not in ProHandy. Live provider tracking, provider subscription plans and a serviceman app are on the roadmap, not in the current release. Urban Company automatically assigns a verified professional; in ProHandy the admin can assign a provider to a booking, and customers can also choose preferred staff or hire from job-post offers.
        </p>
      </div>
    </section>
  );
}
