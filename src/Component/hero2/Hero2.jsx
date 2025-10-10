import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import paris from '../../assets/paris.jpeg';
import india from '../../assets/india.jpg';
import aus from '../../assets/Austrilia.jpg';
import turkey from '../../assets/images(2).jpeg';

gsap.registerPlugin(ScrollTrigger);

const Hero2 = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef(null);

  useGSAP(() => {
    if (!titleRef.current || !cardsRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2000",
        scrub: true,
        pin: true,
      },
    });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.5 }
    );

    const cards = gsap.utils.toArray(".cards");
    tl.fromTo(
      cards,
      { opacity: 0, x: 600 },
      { opacity: 1, x: 0, duration: 0.6, stagger: 0.2 }
    );
  }, { scope: sectionRef });

  return (
    <div
      ref={sectionRef}
      className="bg-gradient-to-b to-[#8F36FF] from-white via-[#DAB6FF] h-screen rounded-2xl flex items-center justify-center"
    >
      <div className="w-full max-w-[90vw] md:max-w-[85vw] lg:max-w-[100vw] flex flex-col md:flex-row items-center justify-between px-4 md:px-10">
        {/* Left Column */}
        <div className="flex flex-col items-start justify-center text-center md:text-left mb-10 md:mb-0 md:w-1/2">
          <h1
            ref={titleRef}
            className="text-[12vw] md:text-[8vw] font-bold text-[#8F36FF] leading-[1.1]"
          >
            Travelo
          </h1>
          <p className="text-xl md:text-2xl font-light text-zinc-700">
            places you can go
          </p>
        </div>

        {/* Right Column - Cards */}
        <div className="overflow-x-auto md:overflow-hidden w-full">
          <div
            ref={cardsRef}
            className="flex flex-nowrap gap-5 h-full items-center"
          >
            {[paris, india, aus, turkey].map((img, i) => (
              <div
                key={i}
                className="cards w-48 sm:w-56 md:w-55 h-72 sm:h-80 bg-black rounded-3xl flex-shrink-0 relative group overflow-hidden"
              >
                <img
                  src={img}
                  alt="location"
                  className="h-full w-full object-cover rounded-3xl group-hover:opacity-90 transition"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                  <h1 className="text-white text-xl font-bold">Place {i + 1}</h1>
                  <button className="mt-2 bg-purple-400 px-4 py-1 rounded-lg hover:bg-purple-500 hover:scale-110 hover:shadow-lg transition-all duration-300 transform">Read More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero2;
