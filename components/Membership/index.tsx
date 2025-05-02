import Image from 'next/image';
import Link from 'next/link';

const Membership = () => {
  return (
    <section
      id="membership"
      className="relative h-dvh w-full flex items-center text-white overflow-hidden"
    >
      <Image
        src="/images/membership.png"
        alt="Man on stationary bike in a suit"
        layout="fill"
        objectFit="cover"
        quality={90}
        priority
        className="absolute inset-0 z-0"
      />

      <div className="absolute inset-0 bg-black/30 z-10"></div>

      <div
        className="relative z-20 flex flex-col w-full h-full justify-center
                   px-8 lg:px-[17rem]"
      >
        <h2
          className="font-h1 text-[6vw] md:text-[5rem] lg:text-[6rem] leading-none mb-4
                     text-left w-full"
        >
          Miami's Only <br />
          Social Wellness Club
        </h2>

        <div className="mt-8 flex items-center self-start h-[3.75rem]">
          <span className="font-body-text relative mr-[1.1rem] text-[4rem] leading-none">(</span>
          <Link
            href="#"
            className="nav-link text-[20px] uppercase tracking-[0.02em]
                         transition-colors duration-300 hover:text-gray-300"
          >
            Click to join the waiting list
          </Link>
          <span className="font-body-text relative ml-[1.1rem] text-[4rem] leading-none">)</span>
        </div>
      </div>
    </section>
  );
};

export default Membership;
