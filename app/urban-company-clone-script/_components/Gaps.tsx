export default function Gaps() {
  return (
    <section className="py-16 sm:py-20" style={{ background: '#F5F6F8' }}>
      <div className="container-page px-4 sm:px-6 lg:px-0 max-w-[800px]">
        <h2 className="text-[28px] sm:text-[36px] font-bold text-[#0F1112] leading-tight mb-4">
          What ProHandy doesn&apos;t do
        </h2>
        <p className="text-[15px] leading-7 text-[#484848] mb-6">
          ProHandy covers fixed-price booking, verification, payments and commission. It does not reproduce every Urban Company revenue line or operations feature.
        </p>
        <ul className="flex flex-col gap-3 text-[15px] leading-7 text-[#484848]">
          <li>Customer memberships are not included.</li>
          <li>Selling products to customers or professionals is not included.</li>
          <li>Live provider tracking is on the roadmap, not in the current release.</li>
          <li>Provider subscription plans are on the roadmap, not in the current release.</li>
          <li>A serviceman (staff) app is on the roadmap, not in the current release.</li>
          <li>The demo apps are on Google Play, not the App Store.</li>
        </ul>
        <p className="mt-6 text-[15px] leading-7 text-[#484848]">
          Urban Company&apos;s automatic assignment model differs: the platform assigns a verified professional. In ProHandy the admin can assign a provider to a booking. Customers can also choose preferred staff or hire from job-post offers.
        </p>
      </div>
    </section>
  );
}
