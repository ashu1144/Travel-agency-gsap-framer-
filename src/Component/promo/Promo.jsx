import React, {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import asianWoman from "../../assets/asianWoman1.png";

gsap.registerPlugin(ScrollTrigger);

// ------------------ Counter Component ------------------

const Counter = forwardRef(({ end = 100, duration = 2.5, suffix = "" }, ref) => {
  const [count, setCount] = useState(0);
  const tweenRef = useRef();

  useImperativeHandle(ref, () => ({
    play: () => tweenRef.current?.play()
  }));

  useEffect(() => {
    const counterObj = { val: 0 };
    tweenRef.current = gsap.to(counterObj, {
      val: end,
      duration,
      ease: "power1.out",
      paused: true,
      onUpdate: () => setCount(Math.floor(counterObj.val))
    });

    return () => tweenRef.current?.kill();
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
});

// ------------------ Promo Component ------------------

const Promo = () => {
  const containerRef = useRef(null);
  const countersRef = useRef([]);

  const stats = [
    { end: 200, label: "Holiday Package", suffix: "+" },
    { end: 450, label: "Holiday Package", suffix: "+" },
    { end: 12, label: "Holiday Package", suffix: "+" },
    { end: 12, label: "Holiday Package", suffix: "k+" }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          onEnter: () => {
            countersRef.current.forEach(counter => counter?.play());
          },
          once: true
        }
      });

      tl.from(".yellow-container", {
        x: -400,
        opacity: 0,
        duration: 2,
        ease: "power2.out"
      });

      tl.from(
        ".yellow-container img",
        {
          y: 0,
          opacity: 0,
          duration: 2,
          ease: "power2.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-screen flex flex-col md:flex-row items-center mt-10 md:mt-20 max-sm:mt-20 promo "
    >
      {/* Left Section */}
      <div
        className="
          flex-shrink-0
          w-full
          md:w-[720px]
          min-h-[300px]
          md:h-[559px]
          bg-amber-300
          rounded-r-full
          relative
          flex
          justify-center
          items-end
          overflow-visible
          yellow-container
        "
      >
        <img
          src={asianWoman}
          alt="Asian Woman"
          className="
            w-3/4
            md:w-[571px]
            h-auto
            md:h-[696px]
            absolute
            left-20
            md:left-[7vw]
            bottom-0
            object-contain
          "
        />
      </div>

      {/* Right Section */}
      <div className="flex flex-col justify-center mt-8 md:mt-0 md:ml-16 flex-1 max-w-xl px-2 md:px-0 text-center md:text-left">
        <h2 className="text-purple-800 font-medium tracking-wide text-3xl sm:text-4xl mb-2">
          TRAVEL POINT
        </h2>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-wider leading-tight sm:leading-[4vw] mb-2">
          We help you find your dream destination
        </h1>
        <p className="text-md text-zinc-600 mb-6 px-1 sm:px-2">
          Hay! Travelo is here to help you find your dream holiday. Just pick
          where you want to go and buy the ticket.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
          {stats.map(({ end, label, suffix }, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center sm:items-start justify-center"
            >
              <h1 className="text-purple-700 text-3xl sm:text-4xl font-bold">
                <Counter
                  ref={(el) => (countersRef.current[idx] = el)}
                  end={end}
                  duration={2.5}
                  suffix={suffix}
                />
              </h1>
              <p className="text-zinc-600">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Promo;
