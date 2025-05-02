import Image from 'next/image';

interface ServicesContent2Props {
  className: string;
  activeHighlightIndex: number;
  highlights: string[];
}

const ServicesContent2 = ({
  className,
  activeHighlightIndex,
  highlights,
}: ServicesContent2Props) => {
  return (
    <div className={className}>
      <div className="content-left w-full text-black">
        <h2 className="font-h2 mb-[8rem] max-w-[77rem] w-full">
          Premium Wellness That Reaches Beyond Zip Codes
        </h2>

        <p className="font-body-text mb-[8rem] max-w-[77rem] w-full">
          Our virtual practice delivers lab-based protocols, premium peptides, and personalized
          wellness — all with the rigor of in-clinic care. This is a new standard in remote health,
          delivered to your door.
        </p>

        <div className="relative">
          <h3 className="font-din text-[20px] font-medium uppercase mb-[4rem] text-black tracking-wider">
            KEY HIGHLIGHTS:
          </h3>

          <div className="absolute top-[calc(1em + 8rem)] left-[11rem] w-full">
            <div className="flex items-center highlights">
              <span className="text-[7rem] font-light leading-none text-black/80"> ( </span>
              <div className="h-[6rem] max-w-[54rem] w-full">
                <ul
                  className="transition-transform duration-300 ease-out"
                  style={{ transform: `translateY(var(--services2-highlights-translateY, 0rem))` }}
                >
                  {highlights.map((highlight, index) => (
                    <li
                      key={index}
                      className="h-[6rem] flex items-center justify-center text-center"
                    >
                      <span
                        className={`font-din text-[32px] uppercase tracking-wider transition-opacity duration-300 ease-out
                                    ${
                                      index === activeHighlightIndex ? 'opacity-100' : 'opacity-30'
                                    }`}
                      >
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <span className="text-[7rem] font-light leading-none text-black/80"> ) </span>
            </div>
          </div>
        </div>
      </div>

      <div className="content-right w-[60rem] max-w-full min-w-[35%]">
        <Image
          src="/images/services-2.png"
          alt="Premium virtual wellness services"
          width={800}
          height={800}
          className="w-auto h-auto object-contain max-w-full"
        />
      </div>
    </div>
  );
};

export default ServicesContent2;
