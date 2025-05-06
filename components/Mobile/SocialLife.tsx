'use client';

import Image from 'next/image';

const SocialLife = () => {
  return (
    <div className="relative min-h-screen w-full flex flex-col">
      <div className="absolute inset-0 z-0 h-full w-full animate" data-scroll>
        <Image
          src="/images/ws-3.png"
          alt="Well Society Social Life"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div
        className="relative z-20 flex flex-col justify-center h-full min-h-[50vh] pt-[20rem] pl-28 animate"
        data-scroll
      >
        <h2 className="text-[18px] font-condensed font-light mb-14 text-white">Social Life</h2>

        <h3 className="text-white font-condensed text-[32px] leading-tight mb-20 max-w-[320px]">
          What's the point of
          <br />
          a private jet when your
          <br />
          body's stuck in economy?
        </h3>
      </div>

      <div className="relative z-20 px-28 pb-[20rem] mt-auto animate" data-scroll>
        <p className="text-white text-[18px] font-body text-right max-w-[320px] mx-auto">
          Purus enim commodo venenatis leo varius. Nisi mattis integer lorem sagittis nulla ornare
          tempor diam faucibus. Id id ultricies faucibus mattis faucibus elementum maecenas magna
          nunc. Et est urna consectetur ac sit urna. Mi tempus convallis.
        </p>
      </div>
    </div>
  );
};

export default SocialLife;
