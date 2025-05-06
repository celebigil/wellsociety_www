import Image from 'next/image';

interface ServicesContent1Props {
  className: string;
  activeHighlightIndex: number;
  highlights: string[];
}

const ServicesContent1 = ({
  className,
  activeHighlightIndex,
  highlights,
}: ServicesContent1Props) => {
  return (
    <div className={className}>
      <div className="content-left w-full text-black animate" data-scroll>
        <h2 className="font-h2 mb-[8rem] max-w-[77rem] lg:w-full lg:relative lg:top-0 w-[100vw] top-[-27vw] absolute ">
          The future of wellness has a guest list
          <span>— And it starts in Miami</span>
        </h2>

        <p className="font-body-text mb-[8rem] max-w-[77rem] w-full">
          Designed for those who expect their biology to keep up with their ambition, we've created
          a high-performance ecosystem where bio-optimization and deep personal care are
          non-negotiables. Our team of MDs and performance experts combine advanced diagnostics with
          breakthrough interventions to help you feel sharper, recover faster, and live longer.
        </p>

        <div className="relative">
          <h3 className="font-din text-[20px] lg:text-[2rem] font-medium uppercase mb-[4rem] text-black tracking-wider">
            KEY HIGHLIGHTS:
          </h3>

          <div className="absolute top-[calc(1em + 8rem)] left-[11rem] w-full">
            <div className="flex items-center highlights">
              <span className="text-[7rem] font-light leading-none text-black/80"> ( </span>
              <div className="h-[6rem] max-w-[54rem] w-full">
                <ul
                  className="transition-transform duration-300 ease-out "
                  style={{
                    transform: `translateY(var(--services1-highlights-translateY, 0rem))`,
                  }}
                >
                  {highlights.map((highlight, index) => {
                    const distance = Math.abs(index - activeHighlightIndex);
                    let opacity;
                    if (distance === 0) {
                      opacity = 1;
                    } else if (distance === 1) {
                      opacity = 0.4;
                    } else if (distance === 2) {
                      opacity = 0.1;
                    } else {
                      opacity = 0;
                    }

                    return (
                      <li
                        key={index}
                        className="h-[6rem] flex items-center justify-center text-center"
                      >
                        <span
                          className="font-din text-[16px] lg:text-[2.25rem] uppercase tracking-wider transition-opacity duration-300 ease-out"
                          style={{ opacity: opacity }}
                        >
                          {highlight}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <span className="text-[7rem] font-light leading-none text-black/80"> ) </span>
            </div>
          </div>
        </div>
      </div>

      <div className="content-right w-[60rem] max-w-full min-w-[35%]">
        <Image
          src="/images/services-1.png"
          alt="Advanced wellness services"
          width={800}
          height={800}
          className="w-auto h-auto object-contain max-w-full animate"
          data-scroll
        />
      </div>
    </div>
  );
};

export default ServicesContent1;
