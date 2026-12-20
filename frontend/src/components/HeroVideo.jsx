import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HeroVideo() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setTilt({ x, y });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      className="relative h-[85vh] md:h-screen w-full overflow-hidden perspective-1500"
      style={{ perspective: "1500px" }}
    >
      {/* Desktop Video (horizontal) */}
      <video
        autoPlay muted loop playsInline
        className="hidden md:block absolute inset-0 w-full h-full object-cover animate-slow-zoom"
        style={{
          transform: `translate3d(${tilt.x * -0.6}px, ${tilt.y * -0.6}px, -60px) scale(1.12)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        <source src="/videos/shiv-landscape.mp4" type="video/mp4" />
      </video>

      {/* Mobile Video (vertical) */}
      <video
        autoPlay muted loop playsInline
        className="block md:hidden absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/lord-shiv-phoneglow.mp4" type="video/mp4" />
      </video>

      {/* 3D rotating rings (desktop) */}
      <div
        className="absolute top-1/2 right-1/4 w-[500px] h-[500px] -translate-y-1/2 rounded-full border border-amber-500/20 animate-spin-ring pointer-events-none hidden md:block"
        style={{ transformStyle: "preserve-3d" }}
      />
      <div
        className="absolute top-1/2 right-1/4 w-[350px] h-[350px] -translate-y-1/2 rounded-full border border-amber-400/10 animate-spin-ring pointer-events-none hidden md:block"
        style={{ animationDirection: "reverse", animationDuration: "15s" }}
      />

      {/* Glow orbs */}
      <div
        className="absolute top-1/4 left-10 w-40 h-40 bg-amber-500/25 rounded-full blur-3xl animate-float-orb pointer-events-none"
        style={{ transform: "translateZ(80px)" }}
      />
      <div
        className="absolute bottom-1/4 right-10 w-56 h-56 bg-orange-600/25 rounded-full blur-3xl animate-float-orb pointer-events-none"
        style={{ animationDelay: "2s", transform: "translateZ(120px)" }}
      />

      {/* Gradient Overlay:
          Desktop pe left side dark taaki left text clear dikhe aur right face na dhake.
          Mobile pe bottom se dark gradient. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/30 md:bg-gradient-to-r md:from-black/95 md:via-black/60 md:to-transparent" />

      {/* Text Container:
          Mobile: bottom-center (justify-end pb-12)
          Desktop: left-center (md:items-start md:justify-center md:text-left md:pl-16 lg:pl-24) */}
      <div
        className="relative z-10 flex flex-col items-center justify-end md:items-start md:justify-center h-full text-center md:text-left px-6 pb-14 md:pb-0 md:pl-16 lg:pl-24 max-w-7xl mx-auto"
        style={{
          transform: `translate3d(${tilt.x * 0.3}px, ${tilt.y * 0.3}px, 40px)`,
          transition: "transform 0.3s ease-out",
          transformStyle: "preserve-3d",
        }}
      >
        <div className="animate-fade-up max-w-lg" style={{ transform: "translateZ(80px)" }}>
          <p className="text-amber-400 tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs mb-2 md:mb-4 uppercase font-semibold drop-shadow-md">
            Handcrafted Radium Idols
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-2 md:mb-4 animate-pulse-glow leading-tight">
            Divine Glow of Lord Shiva
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-6 md:mb-8 max-w-md drop-shadow">
            Radium statues that illuminate your sacred space in the dark.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-3 md:px-8 md:py-3.5 rounded-full shadow-[0_0_30px_rgba(245,158,11,0.6)] hover:shadow-[0_0_60px_rgba(245,158,11,0.9)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 text-sm md:text-base"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}