import Image from "next/image";
import { useState, useEffect, useRef } from "react";

interface ServicesContent2Props {
  className: string;
  activeHighlightIndex: number;
  highlights: string[];
}

const images = [
  "/images/pills/vial (1).png",
  "/images/pills/vial (2).png",
  "/images/pills/vial (3).png",
  "/images/pills/vial (4).png",
  "/images/pills/vial (5).png",
  "/images/pills/vial (6).png",
  "/images/pills/vial (7).png",
];

const ServicesContent2 = ({
  className,
  activeHighlightIndex,
  highlights,
}: ServicesContent2Props) => {
  const [imageIndex1, setImageIndex1] = useState(0);
  const [imageIndex2, setImageIndex2] = useState(1);
  const [showImage1, setShowImage1] = useState(true);
  const imageRef = useRef<HTMLDivElement>(null);

  // Effect to cycle through images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (showImage1) {
        // Image1 is currently visible, prepare Image2 for fade in
        setImageIndex2((imageIndex1 + 1) % images.length);
      } else {
        // Image2 is currently visible, prepare Image1 for fade in
        setImageIndex1((imageIndex2 + 1) % images.length);
      }
      // Toggle which image is shown
      setShowImage1(!showImage1);
    }, 3000);

    return () => clearInterval(interval);
  }, [showImage1, imageIndex1, imageIndex2]);

  return (
    <div className={className}>
      <div className="content-left w-full text-black animate" data-scroll>
        <h2 className="font-h2 mb-[8rem] max-w-[77rem] lg:w-full lg:relative lg:top-0 w-[100vw] top-[-27vw] absolute ">
          Premium Wellness That Reaches Beyond Zip Codes
        </h2>

        <p className="font-body-text mb-[8rem] max-w-[77rem] w-full">
          Our virtual practice delivers lab-based protocols, premium peptides,
          and personalized wellness — all with the rigor of in-clinic care. This
          is a new standard in remote health, delivered to your door.
        </p>

        <div className="relative">
          <h3 className="font-din text-[20px] lg:text-[2rem] font-medium uppercase mb-[4rem] text-black tracking-wider">
            KEY HIGHLIGHTS:
          </h3>

          <div className="absolute top-[calc(1em + 8rem)] left-[11rem] w-full">
            <div className="flex items-center highlights">
              <span className="text-[7rem] font-light leading-none text-black/80">
                {" "}
                ({" "}
              </span>
              <div className="h-[6rem] max-w-[54rem] w-full">
                <ul
                  className="transition-transform duration-300 ease-out"
                  style={{
                    transform: `translateY(var(--services2-highlights-translateY, 0rem))`,
                  }}
                >
                  {highlights.map((highlight, index) => (
                    <li
                      key={index}
                      className="h-[6rem] flex items-center justify-center text-center"
                    >
                      <span
                        className={`font-din lg:text-[3rem] text-[16px] uppercase tracking-wider transition-opacity duration-300 ease-out
                                    ${
                                      index === activeHighlightIndex
                                        ? "opacity-100"
                                        : "opacity-30"
                                    }`}
                      >
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <span className="text-[7rem] font-light leading-none text-black/80">
                {" "}
                ){" "}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="content-right w-[26.8rem] max-w-full">
        <div
          ref={imageRef}
          className="relative h-auto"
          style={{ aspectRatio: "1/1" }}
        >
          {/* First image */}
          <div
            className="absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out"
            style={{ opacity: showImage1 ? 1 : 0 }}
          >
            <Image
              src={images[imageIndex1]}
              alt="Premium virtual wellness services"
              width={800}
              height={800}
              className="w-auto h-auto object-contain max-w-full"
            />
          </div>

          {/* Second image */}
          <div
            className="absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out"
            style={{ opacity: showImage1 ? 0 : 1 }}
          >
            <Image
              src={images[imageIndex2]}
              alt="Premium virtual wellness services"
              width={800}
              height={800}
              className="w-auto h-auto object-contain max-w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesContent2;
