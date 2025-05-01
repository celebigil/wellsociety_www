import Image from "next/image";

const ServicesContent1 = ({ className }: { className: string }) => {
  const virtualHighlights = [
    "Virtual Consultations",
    "Personalized Protocols",
    "Nationwide Reach",
    "Standardized Quality & Care",
  ];

  return (
    <div className={className}>
      <div className="content-left w-[77rem] max-w-full">
        <h2 className="font-h2 mb-[8rem] max-w-[66rem]">
          Premium Wellness That Reaches Beyond Zip Codes
        </h2>

        <p className="font-body-text mb-[8rem]">
          Our virtual practice delivers lab-based protocols, premium peptides,
          and personalized wellness — all with the rigor of in-clinic care. This
          is a new standard in remote health, delivered to your door.
        </p>

        <div className="key-highlights">
          <h3 className="font-din text-[2.2rem] font-medium uppercase mb-[2rem] text-black">
            KEY HIGHLIGHTS:
          </h3>

          <div className="highlights-carousel relative overflow-hidden">
            <div className="virtual-highlights relative inline-flex flex-col">
              {virtualHighlights.map((highlight, index) => (
                <span key={index} className="block pb-[2rem] font-body-text">
                  {highlight}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="content-right w-[29rem] max-w-full min-w-[25%]">
        <Image
          src="/images/services-2.png"
          alt="Premium virtual wellness services"
          width={500}
          height={500}
          className="w-auto h-auto object-contain max-w-full"
        />
      </div>
    </div>
  );
};

export default ServicesContent1;
