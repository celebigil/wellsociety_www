'use client';

import { useModal } from '@/context/ModalContext';
import Image from 'next/image';

const Membership = () => {
  const { openWaitlistModal } = useModal();
  return (
    <div className="relative min-h-screen w-full bg-[#2934B5] flex flex-col">
      <div className="absolute right-0 top-0 z-10 h-full w-full animate" data-scroll>
        <Image
          src="/images/membership-mobile.png"
          alt="Well Society Membership"
          fill
          className="object-contain object-right"
          priority
        />
      </div>

      <div
        className="relative z-20 flex flex-col justify-center h-full min-h-[80vh] pt-[20rem] px-28 animate"
        data-scroll
      >
        <h2 className="text-[18px] font-condensed font-light mb-14 text-white">Membership</h2>

        <h3 className="text-white font-condensed text-[32px] leading-none max-w-3xl">
          Miami's Only
          <br />
          Social Wellness Club
        </h3>
      </div>

      <div
        className="relative z-20 w-full flex justify-center pb-[20rem] mt-auto animate"
        data-scroll
      >
        <button onClick={openWaitlistModal} className="text-white flex items-center font-condensed">
          <span className="mr-2 text-[48px] leading-none">(</span>
          <span className="text-white leading-none font-din tracking-[0.02em] text-[16px] uppercase">
            CLICK TO JOIN THE WAITING LIST
          </span>
          <span className="ml-2 text-[48px] leading-none">)</span>
        </button>
      </div>
    </div>
  );
};

export default Membership;
