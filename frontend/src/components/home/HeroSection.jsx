import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "tsparticles-slim";

const HeroSection = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center bg-[#05060f] overflow-hidden">

      {/* Background Particles */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: "#05060f" },
          fpsLimit: 60,
          particles: {
            number: { value: 80 },
            color: { value: "#7c3aed" },
            links: {
              enable: true,
              color: "#6366f1",
              distance: 150,
              opacity: 0.3,
              width: 1,
            },
            move: { enable: true, speed: 1 },
            size: { value: 2 },
            opacity: { value: 0.5 },
          },
        }}
        className="absolute inset-0"
      />

      {/* Floating 3D Orbs */}
      <div className="absolute w-32 h-32 bg-purple-600 rounded-full blur-3xl opacity-30 animate-pulse top-20 left-32"></div>
      <div className="absolute w-40 h-40 bg-indigo-600 rounded-full blur-3xl opacity-30 animate-pulse bottom-32 right-40"></div>
      <div className="absolute w-24 h-24 bg-cyan-500 rounded-full blur-3xl opacity-30 animate-pulse top-1/2 right-1/4"></div>

      {/* Content Layer */}
      <div className="relative z-10 text-center max-w-4xl px-6">
        <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            SynapseIQ Health
          </span>
        </h1>

        <p className="mt-8 text-gray-400 text-lg leading-relaxed">
          AI-powered healthcare intelligence platform integrating predictive
          modeling, machine learning pipelines, and scalable medical AI systems.
        </p>

        <button className="mt-10 px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-xl shadow-lg shadow-purple-600/30 transition text-white font-medium">
          Explore Platform
        </button>
      </div>

    </section>
  );
};

export default HeroSection;
