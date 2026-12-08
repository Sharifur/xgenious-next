export default function BookCall() {
  return (
    <section id="booking" className="bg-white scroll-mt-24">
      <div className="container-page px-4 sm:px-6 lg:px-0">
        <div className="flex flex-col items-center text-center gap-3 pb-8 pt-14 sm:pt-20">
          <h2 className="text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] font-semibold text-[#0F1112]">
            Book your vibe code audit
          </h2>
          <p className="text-[16px] leading-[24px] text-[#484848] max-w-[560px]">
            Pick a time, tell us which audit you want and share a link to your app. We&apos;ll confirm the price before you pay.
          </p>
        </div>
        <div className="rounded-[20px] sm:rounded-[24px] overflow-hidden">
          <iframe
            src="https://crm.xgenious.com/public/xgenious/meetings/book-a-30-min-strategy-call"
            title="Book a vibe code audit call"
            width="100%"
            height="700"
            frameBorder="0"
            allowFullScreen
            className="block w-full"
          />
        </div>
      </div>
    </section>
  );
}
