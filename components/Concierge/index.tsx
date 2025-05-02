'use client';

import Image from 'next/image';

export default function ConciergeForm() {
  return (
    <section
      id="concierge"
      className="relative min-h-screen w-full py-24 flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/images/concierge.png"
          alt="Concierge background"
          layout="fill"
          objectFit="cover"
          className="opacity-50"
        />
        <div className="absolute inset-0 bg-black/30 z-10"></div>
      </div>

      <div className="container mx-auto px-[6rem] lg:px-6 relative z-20 max-w-[1024px]">
        <h2 className="font-condensed text-[32px] lg:text-[64px] text-white mb-12">Concierge</h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 lg:gap-y-6">
          <div className="flex flex-col gap-10 lg:gap-6">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="w-full bg-transparent font-body text-[16px] border border-white/40 rounded-full px-10 lg:px-6 py-12 text-white placeholder-white/70  focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                className="w-full bg-transparent font-body text-[16px] border border-white/40 rounded-full px-10 lg:px-6 py-12 text-white placeholder-white/70  focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email *"
                className="w-full bg-transparent font-body text-[16px] border border-white/40 rounded-full px-10 lg:px-6 py-12 text-white placeholder-white/70  focus:outline-none focus:border-white"
              />
            </div>
            <div className="mt-4">
              <button
                type="submit"
                className="bg-white text-blue font-condensed text-[20px] font-medium px-12 w-[18rem] py-3 rounded-full inline-block hover:bg-gray-200 transition-colors duration-300"
              >
                Send
              </button>
            </div>
          </div>

          <div>
            <textarea
              name="message"
              placeholder="Message"
              rows={8}
              className="w-full h-full bg-transparent font-body text-[16px] border border-white/40 rounded-[20px] px-10 lg:px-6 py-12 lg:py-4 text-white placeholder-white/70  focus:outline-none focus:border-white resize-none"
            ></textarea>
          </div>
        </form>
      </div>
    </section>
  );
}
