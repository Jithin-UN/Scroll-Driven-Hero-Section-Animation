import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const headlineRef = useRef(null);
  const statsRef = useRef([]);
  const imageRef = useRef(null);

  useEffect(() => {

    // Headline animation
    gsap.fromTo(
      headlineRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );

    // Stagger stats animation
    gsap.fromTo(
      statsRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.3,
        delay: 0.5,
        ease: "power3.out",
      }
    );

  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      gsap.to(imageRef.current, {
        y: scrollY * 0.3,
        ease: "power2.out",
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="h-screen flex flex-col justify-center items-center bg-black text-white relative overflow-hidden">
  <h1
    ref={headlineRef}
    className="text-6xl tracking-[1rem] font-bold z-10"
  >
    W E L C O M E I T Z F I Z Z
  </h1>

  <div className="flex gap-12 mt-10 z-10">
    {["+120%", "+340%", "+89%"].map((stat, i) => (
      <div
        key={i}
        ref={(el) => (statsRef.current[i] = el)}
        className="text-center"
      >
        <h2 className="text-3xl font-semibold">{stat}</h2>
        <p className="text-sm text-gray-400">Growth Metric</p>
      </div>
    ))}
  </div>

  <img
    ref={imageRef}
    src="/car.png"
    alt="Car"
    className="absolute bottom-0 w-150 z-0"
  />
</section>
  );
}