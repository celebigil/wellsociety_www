import Image from "next/image";

const ServicesContent1 = ({ className }: { className: string }) => {
  const inPersonHighlights = [
    "Advanced Diagnostics",
    "Hyperbaric Chamber",
    "Cold Plunge & Sauna",
    "IV & Exosome Therapies",
  ];

  return (
    <div className={className}>
      <div className="content-left max-w-[62rem]">
        <h2 className="font-h2 mb-[10.6rem]">
          The future of wellness has a guest list
          <br />
          <span>— And it starts in Miami</span>
        </h2>

        <p className="font-body-text mb-[10.6rem]">
          Designed for those who expect their biology to keep up with their
          ambition, we've created a high-performance ecosystem where
          bio-optimization and deep personal care are non-negotiables. Our team
          of MDs and performance experts combine advanced diagnostics with
          breakthrough interventions to help you feel sharper, recover faster,
          and live longer.
        </p>

        <div className="key-highlights">
          <h3 className="font-din text-[22px] font-medium uppercase mb-[2rem] text-black">
            KEY HIGHLIGHTS:
          </h3>

          <div className="highlights-carousel relative overflow-hidden h-[5rem]">
            <div className="in-person-highlights relative inline-flex flex-col">
              {inPersonHighlights.map((highlight, index) => (
                <span key={index} className="block pb-[2rem] font-body-text">
                  {highlight}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="content-right">
        <Image
          src="/images/services-1.png"
          alt="Advanced wellness services"
          width={800}
          height={800}
          className="w-auto h-auto object-contain"
        />
      </div>
    </div>
  );
};

export default ServicesContent1;
