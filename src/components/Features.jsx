import React from "react";

export default function FeaturesSection() {
  return (
    <section className="bg-gray-100 w-full py-16 px-6 md:px-16 font-sans">
        <div className="lg:hidden md:hidden p-6 snap-center">
          <span className="text-pink-600 font-semibold tracking-wide mb-3 block">
            — About Us
          </span>
          <h2 className="font-serif text-2xl font-bold leading-snug text-gray-900">
            Lilypad is the only Real Estate Investment tool you need for your business
          </h2>
        </div>
      <div className="md:hidden overflow-x-auto flex gap-6 pb-6 snap-x snap-mandatory">
        {[
          {
            title: "Become a Data-Driven Investor",
            desc: "Lilypads is the cloud-based real estate investment platform that helps you make data-driven investment decisions and assists with reaching your long term investment objectives.",
          },
          {
            title: "Lilypads can help you make smarter decisions.",
            desc: "Streamline your investment evaluation process and collaborate in reaching your long term investment objectives.",
          },
          {
            title: "Manager Due Diligence",
            desc: "Evaluate managers against your objectives using traditional risk metrics with factor analysis.",
          },
          {
            title: "Optimize Asset Allocation",
            desc: "Understand the underlying risk drivers using Lilypads factors and optimize the portfolio.",
          },
          {
            title: "Our Subscribers",
            desc: "Serving global subscribers—Pension funds, Banks, Family offices, Asset managers, Wealth Managers.",
          },
        ].map((item, i) => (
          <div key={i} className="min-w-[90%] bg-white shadow rounded-xl p-6 snap-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center shadow">
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="#6B46C1" opacity="0.3" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg text-gray-900">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="hidden md:grid md:grid-cols-3 gap-0">
        <div className="md:col-span-1 flex flex-col justify-start pr-12">
          <span className="text-pink-600 font-semibold tracking-wide mb-3">
            — About Us
          </span>
          <h2 className="lg:text-[34px] md:text-[34px] lg:mb-[45px] md:mb-[45px] font-bold leading-snug text-gray-900">
            Lilypad is the only Real Estate Investment tool you need for your
            business
          </h2>
        </div>
        <div className="space-y-3 border-l border-gray-300 pl-10">
          <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center shadow">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 12c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 
              1.8-4 4 1.8 4 4 4zm0 2c-3.3 0-10 1.7-10 
              5v2h20v-2c0-3.3-6.7-5-10-5z" fill="#6B46C1"/>
            </svg>
          </div>
          <h3 className="font-semibold text-lg text-gray-900">
            Become a Data-Driven Investor
          </h3>
          <p className="text-gray-600">
            Lilypads is the cloud-based real estate investment platform that
            helps you make data-driven investment decisions and assists with
            reaching your long term investment objectives.
          </p>
        </div>
        <div className="space-y-3 border-l border-gray-300 pl-10">
          <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center shadow">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M4 22h16V2H4v20zm8-2c-1.1 0-2-.9-2-2h4c0 
              1.1-.9 2-2 2zm6-4H6V4h12v12z" fill="#6B46C1"/>
            </svg>
          </div>
          <h3 className="font-semibold text-lg text-gray-900">
            Lilypads can help you make smarter decisions.
          </h3>
          <p className="text-gray-600">
            Streamline your investment evaluation process and collaborate in
            reaching your long term investment objectives.
          </p>
        </div>
        <div className="space-y-3 border-t border-gray-300 pt-10 pr-10">
          <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center shadow">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 12c2.8 0 5-2.2 5-5s-2.2-5-5-5-5 
              2.2-5 5 2.2 5 5 5zm0 2c-3.3 0-10 
              1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" fill="#6B46C1"/>
            </svg>
          </div>
          <h3 className="font-semibold text-lg text-gray-900">
            Manager Due Diligence
          </h3>
          <p className="text-gray-600">
            Evaluate managers against your objectives using traditional risk
            metrics with the addition of factor analysis. All it takes is a set
            of returns.
          </p>
        </div>
        <div className="space-y-3 border-t border-gray-300 pt-10 border-l border-gray-300 pl-10">
          <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center shadow">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M3 3h18v2H3V3zm2 4h14v2H5V7zm-2 
              6h18v2H3v-2zm2 4h14v2H5v-2z" fill="#6B46C1"/>
            </svg>
          </div>
          <h3 className="font-semibold text-lg text-gray-900">
            Optimize Asset Allocation
          </h3>
          <p className="text-gray-600">
            Understand the underlying risk drivers in your portfolio using the
            Lilypads analysis factors and then optimize that portfolio based on
            objectives.
          </p>
        </div>
        <div className="space-y-3 border-t border-gray-300 pt-10 border-l border-gray-300 pl-10">
          <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center shadow">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 12c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 
              1.8-4 4 1.8 4 4 4zm6 1c-.7 0-1.4.1-2 
              .4 1.2.7 2 1.9 2 3.3v2h4v-2c0-2.2-3.1-3.7-6-3.7zm-12 
              0c-.7 0-1.4.1-2 
              .4C5.2 14.1 6 15.3 6 16.7V19H2v-2c0-2.2 
              3.1-3.7 6-3.7z" fill="#6B46C1"/>
            </svg>
          </div>
          <h3 className="font-semibold text-lg text-gray-900">
            Our Subscribers
          </h3>
          <p className="text-gray-600">
            Serving a constellation of global subscribers—Pension funds, Funds of
            Funds, Banks, Family offices, Asset managers, Wealth Managers.
          </p>
        </div>
      </div>
    </section>
  );
}
