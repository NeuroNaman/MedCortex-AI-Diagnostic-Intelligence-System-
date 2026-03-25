



// import MetricsSection from "./MetricsSection";
// import { useEffect, useRef } from "react";
// import ServicesSection from "./ServicesSection";

// const Home = () => {
//   const canvasRef = useRef(null);
//   const mouse = useRef({ x: null, y: null });

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");

//     let particlesArray = [];
//     // Increased particle count for a denser, more complex neural look
//     const numberOfParticles = 120;

//     canvas.width = window.innerWidth;
//     canvas.height = window.innerHeight;

//     const mouseMoveHandler = (event) => {
//       mouse.current.x = event.clientX;
//       mouse.current.y = event.clientY;
//     };

//     const mouseLeaveHandler = () => {
//       mouse.current.x = null;
//       mouse.current.y = null;
//     };

//     window.addEventListener("mousemove", mouseMoveHandler);
//     window.addEventListener("mouseleave", mouseLeaveHandler);

//     class Particle {
//       constructor() {
//         this.x = Math.random() * canvas.width;
//         this.y = Math.random() * canvas.height;
//         this.size = Math.random() * 1.5 + 0.5; // Finer, more delicate particles
//         this.speedX = (Math.random() - 0.5) * 0.5; // Slower, more deliberate movement
//         this.speedY = (Math.random() - 0.5) * 0.5;
//       }

//       update() {
//         this.x += this.speedX;
//         this.y += this.speedY;

//         if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
//         if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

//         // Interactive pushing effect
//         if (mouse.current.x != null) {
//           const dx = this.x - mouse.current.x;
//           const dy = this.y - mouse.current.y;
//           const distance = Math.sqrt(dx * dx + dy * dy);
          
//           if (distance < 120) {
//             this.x += dx / 40;
//             this.y += dy / 40;
//           }
//         }
//       }

//       draw() {
//         ctx.fillStyle = "rgba(52, 211, 153, 0.8)"; // Solid emerald
//         ctx.beginPath();
//         ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//         ctx.fill();
//       }
//     }

//     function init() {
//       particlesArray = [];
//       for (let i = 0; i < numberOfParticles; i++) {
//         particlesArray.push(new Particle());
//       }
//     }

//     function connect() {
//       for (let a = 0; a < particlesArray.length; a++) {
//         for (let b = a; b < particlesArray.length; b++) {
//           const dx = particlesArray[a].x - particlesArray[b].x;
//           const dy = particlesArray[a].y - particlesArray[b].y;
//           const distance = Math.sqrt(dx * dx + dy * dy);

//           if (distance < 140) {
//             // Lines fade out the further away particles are from each other
//             const opacity = 1 - (distance / 140);
//             ctx.strokeStyle = `rgba(16, 185, 129, ${opacity * 0.3})`; 
//             ctx.lineWidth = 0.8;
//             ctx.beginPath();
//             ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
//             ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
//             ctx.stroke();
//           }
//         }
//       }
//     }

//     function drawFlashlight() {
//       if (mouse.current.x != null) {
//         const gradient = ctx.createRadialGradient(
//           mouse.current.x, mouse.current.y, 0,
//           mouse.current.x, mouse.current.y, 400
//         );
//         gradient.addColorStop(0, "rgba(16, 185, 129, 0.15)"); // Emerald glow at center
//         gradient.addColorStop(1, "rgba(0, 0, 0, 0)"); // Fades to transparent
        
//         ctx.fillStyle = gradient;
//         ctx.fillRect(0, 0, canvas.width, canvas.height);
//       }
//     }

//     function animate() {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       // Draw the interactive mouse glow first so it sits behind the particles
//       drawFlashlight();

//       particlesArray.forEach((particle) => {
//         particle.update();
//         particle.draw();
//       });

//       connect();
//       requestAnimationFrame(animate);
//     }

//     init();
//     animate();

//     const resizeHandler = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//       init();
//     };

//     window.addEventListener("resize", resizeHandler);

//     return () => {
//       window.removeEventListener("resize", resizeHandler);
//       window.removeEventListener("mousemove", mouseMoveHandler);
//       window.removeEventListener("mouseleave", mouseLeaveHandler);
//     };
//   }, []);

//   return (
//     <>
//       {/* ================= HERO SECTION ================= */}
//       {/* Set base background to match the Metrics section perfectly */}
//       <section className="relative min-h-screen w-full overflow-hidden bg-[#020403] flex items-center justify-center pt-20">

//         {/* Global Tech Grid Overlay */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none z-0"></div>

//         {/* Interactive Neural Canvas */}
//         <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

//         {/* Deep background ambient glows */}
//         <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[150px] pointer-events-none z-0"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-teal-900/10 rounded-full blur-[150px] pointer-events-none z-0"></div>

//         {/* Hero Content Container */}
//         <div className="relative z-10 text-center max-w-5xl px-6 flex flex-col items-center animate-[fadeIn_1s_ease-out]">

//           {/* Luxury Pre-Header Badge */}
//           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#022c22]/40 border border-emerald-500/30 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
//             <span className="relative flex h-2 w-2">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
//             </span>
//             <span className="text-emerald-400 text-xs font-mono tracking-[0.2em] uppercase">
//               Neural Network Online
//             </span>
//           </div>

//           {/* Massive Engineered Typography */}
//           <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white leading-[1.1] mb-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
//             Welcome to <br />
//             <span className="bg-gradient-to-b from-emerald-300 via-emerald-400 to-teal-500 bg-clip-text text-transparent">
//               SynapseIQ Health
//             </span>
//           </h1>

//           <p className="mt-4 text-emerald-100/60 text-lg md:text-xl font-light tracking-wide leading-relaxed max-w-3xl mx-auto">
//             A production-grade AI healthcare intelligence platform integrating
//             predictive modeling, scalable ML pipelines, and deterministic medical
//             decision systems.
//           </p>

//           {/* Ultra-Premium Buttons */}
//           <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6 w-full sm:w-auto">
            
//             {/* Primary Action */}
//             <button className="group relative px-8 py-4 bg-emerald-500 text-[#020403] font-bold tracking-widest uppercase text-sm rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-emerald-400 hover:shadow-[0_0_40px_rgba(52,211,153,0.5)]">
//               {/* Internal shine sweep effect */}
//               <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"></div>
//               <span className="relative z-10 flex items-center justify-center gap-2">
//                 Explore Platform
//                 <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
//               </span>
//             </button>

//             {/* Secondary Action */}
//             <button className="px-8 py-4 bg-[#022c22]/20 border border-emerald-500/30 text-emerald-400 font-bold tracking-widest uppercase text-sm rounded-lg backdrop-blur-xl transition-all duration-300 hover:bg-emerald-900/40 hover:border-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]">
//               View Architecture
//             </button>
//           </div>
//         </div>

//         {/* Scroll Indicator - High Tech HUD Style */}
//         <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3 z-10 opacity-70">
//           <span className="text-[10px] text-emerald-500 font-mono tracking-[0.3em] uppercase">Scroll to initialize</span>
//           <div className="w-[1px] h-12 bg-gradient-to-b from-emerald-500 to-transparent">
//             <div className="w-full h-1/3 bg-emerald-300 animate-[scrollDown_2s_ease-in-out_infinite]"></div>
//           </div>
//         </div>

//         {/* Bottom Fade Mask - Ensures seamless transition into the next section */}
//         <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#020403] to-transparent z-10 pointer-events-none"></div>

//       </section>

//       {/* Global Animations added inline for ease of use */}
//       <style dangerouslySetInnerHTML={{__html: `
//         @keyframes shimmer {
//           100% { transform: translateX(100%); }
//         }
//         @keyframes scrollDown {
//           0% { transform: translateY(-100%); opacity: 0; }
//           50% { opacity: 1; }
//           100% { transform: translateY(200%); opacity: 0; }
//         }
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//       `}} />

//       {/* ================= SERVICES SECTION ================= */}
//       <ServicesSection />
//       <MetricsSection />
//     </>
//   );
// };

// export default Home;


import { useEffect, useRef } from "react";
import ServicesSection from "./ServicesSection";
import MetricsSection from "./MetricsSection";
import CoreModules from "./CoreModules";

const Home = () => {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: null, y: null });

  // ── Neural Particle Canvas ──────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const onMouseMove = (e) => { mouse.current.x = e.clientX; mouse.current.y = e.clientY; };
    const onMouseLeave = () => { mouse.current.x = null; mouse.current.y = null; };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.2 + 0.4;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.isCyan = Math.random() > 0.5;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        const { x, y } = mouse.current;
        if (x != null) {
          const dx = this.x - x, dy = this.y - y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) { this.x += dx / 35; this.y += dy / 35; }
        }
      }
      draw() {
        const c = this.isCyan ? "0,229,255" : "14,165,233";
        ctx.fillStyle = `rgba(${c},0.7)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => { particles = []; for (let i = 0; i < 100; i++) particles.push(new Particle()); };

    const connect = () => {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.strokeStyle = `rgba(0,229,255,${(1 - d / 130) * 0.18})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const drawGlow = () => {
      const { x, y } = mouse.current;
      if (x == null) return;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 350);
      g.addColorStop(0, "rgba(0,229,255,0.08)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawGlow();
      particles.forEach((p) => { p.update(); p.draw(); });
      connect();
      animId = requestAnimationFrame(animate);
    };

    init(); animate();
    const onResize = () => { resize(); init(); };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  // ── Hero stat counters ──────────────────────────────
  useEffect(() => {
    const stats = [
      { id: "s1", end: 12847, fmt: (n) => Math.round(n).toLocaleString() },
      { id: "s2", end: 98.4,  fmt: (n) => n.toFixed(1) + "%" },
      { id: "s3", end: 340,   fmt: (n) => Math.round(n) + "+" },
      { id: "s4", end: 99.9,  fmt: (n) => n.toFixed(1) + "%" },
    ];
    const countUp = (el, end, fmt, dur = 2000) => {
      const start = Date.now();
      const step = () => {
        const t = Math.min((Date.now() - start) / dur, 1);
        const ease = 1 - Math.pow(1 - t, 4);
        if (el) el.textContent = fmt(end * ease);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const timeout = setTimeout(() => {
      stats.forEach(({ id, end, fmt }) => {
        const el = document.getElementById(id);
        if (el) countUp(el, end, fmt);
      });
    }, 600);
    return () => clearTimeout(timeout);
  }, []);

  // ── 3D Card Tilt ────────────────────────────────────
  useEffect(() => {
    const cards = document.querySelectorAll(".svc-card");
    const handlers = [];
    cards.forEach((card) => {
      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(700px) rotateX(${(y - 0.5) * 14}deg) rotateY(${(x - 0.5) * -14}deg) translateZ(8px)`;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
      };
      const onLeave = () => {
        card.style.transform = "perspective(700px) rotateX(0) rotateY(0) translateZ(0)";
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      handlers.push({ card, onMove, onLeave });
    });
    return () => handlers.forEach(({ card, onMove, onLeave }) => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    });
  }, []);

  // ── Scroll Reveal ───────────────────────────────────
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        /* Paste full CSS from globals.css here OR import it */
        /* ... (all the CSS above) ... */
      `}</style>

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 h-16
                       bg-[rgba(2,12,27,0.85)] backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-2.5 font-display font-extrabold text-lg text-white tracking-tight">
          <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#00e5ff]" />
          SynapseIQ
        </div>
        <div className="hidden md:flex gap-8">
          {["Platform","Analytics","Modules","Docs"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}
               className="text-white/50 text-[13px] font-medium tracking-wide hover:text-white transition-colors">
              {l}
            </a>
          ))}
        </div>
        <button className="px-5 py-2 rounded-lg bg-cyan-400/10 border border-cyan-400/25
                           text-cyan-400 text-[13px] font-semibold tracking-widest
                           hover:bg-cyan-400/20 hover:shadow-[0_0_24px_rgba(0,229,255,0.2)] transition-all">
          Request Demo
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen w-full overflow-hidden bg-[#020c1b] flex flex-col items-center justify-center pt-20">

        {/* Neural canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

        {/* Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none"
             style={{ backgroundImage: "linear-gradient(rgba(0,229,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,0.025) 1px,transparent 1px)", backgroundSize: "56px 56px" }} />

        {/* Ambient glows */}
        <div className="absolute -top-24 -left-24 w-[700px] h-[700px] pointer-events-none z-0"
             style={{ background: "radial-gradient(circle,rgba(14,165,233,0.07) 0%,transparent 70%)" }} />
        <div className="absolute -bottom-24 -right-24 w-[600px] h-[600px] pointer-events-none z-0"
             style={{ background: "radial-gradient(circle,rgba(20,184,166,0.06) 0%,transparent 70%)" }} />

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center"
             style={{ animation: "heroFadeIn 1s ease-out both" }}>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-9
                          bg-cyan-400/5 border border-cyan-400/20 backdrop-blur-md"
               style={{ animation: "heroFadeIn 1s 0.1s ease-out both" }}>
            <span className="relative w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-75" />
              <span className="absolute inset-0 rounded-full bg-cyan-400" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-cyan-400">
              Neural Network · Live
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-extrabold text-[clamp(42px,6vw,84px)] leading-[1.04]
                         tracking-[-0.03em] text-white mb-6"
              style={{ animation: "heroFadeIn 1s 0.2s ease-out both" }}>
            The Future of<br />
            <span className="bg-gradient-to-br from-cyan-300 via-sky-400 to-teal-400
                             bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(0,229,255,0.45)]">
              Healthcare AI
            </span>
          </h1>

          <p className="text-[clamp(15px,2vw,18px)] font-light text-slate-300/55 leading-[1.75]
                        max-w-2xl mx-auto mb-12"
             style={{ animation: "heroFadeIn 1s 0.3s ease-out both" }}>
            Production-grade clinical intelligence platform. Predictive diagnostics,
            real-time analytics, and deterministic ML pipelines — built for modern health systems.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
               style={{ animation: "heroFadeIn 1s 0.4s ease-out both" }}>
            <button className="btn-primary group relative overflow-hidden px-8 py-3.5
                               rounded-xl bg-gradient-to-r from-sky-500 to-teal-500
                               text-[#020c1b] font-bold text-[13px] tracking-widest uppercase
                               shadow-[0_0_40px_rgba(0,229,255,0.25)] hover:shadow-[0_0_60px_rgba(0,229,255,0.4)]
                               hover:-translate-y-0.5 transition-all duration-300">
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full
                               bg-gradient-to-r from-transparent via-white/25 to-transparent
                               transition-transform duration-700 skew-x-12" />
              <span className="relative">Explore Platform →</span>
            </button>
            <button className="px-8 py-3.5 rounded-xl bg-white/[0.03] border border-white/10
                               text-white/75 font-semibold text-[13px] tracking-widest uppercase
                               backdrop-blur-xl hover:bg-white/[0.07] hover:border-cyan-400/30
                               hover:text-white hover:-translate-y-0.5 transition-all duration-300">
              View Architecture
            </button>
          </div>

          {/* Stats row */}
          <div className="flex w-full max-w-2xl border border-white/6 rounded-2xl overflow-hidden
                          backdrop-blur-xl bg-white/[0.02]"
               style={{ animation: "heroFadeIn 1s 0.55s ease-out both" }}>
            {[
              { id: "s1", label: "Diagnoses / day" },
              { id: "s2", label: "Model accuracy" },
              { id: "s3", label: "Hospitals" },
              { id: "s4", label: "Uptime SLA" },
            ].map((s, i) => (
              <div key={s.id}
                   className={`flex-1 px-6 py-5 text-center ${i < 3 ? "border-r border-white/6" : ""}`}>
                <div id={s.id} className="font-display font-bold text-[26px] text-white">0</div>
                <div className="font-mono text-[10px] text-white/40 uppercase tracking-widest mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 opacity-50">
          <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-cyan-400">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-cyan-400 to-transparent overflow-hidden">
            <div className="w-full h-1/3 bg-cyan-300/80" style={{ animation: "scrollDown 2s ease-in-out infinite" }} />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-10"
             style={{ background: "linear-gradient(to top,#020c1b,transparent)" }} />
      </section>

      <ServicesSection />
      <MetricsSection />
      <CoreModules />

      <style>{`
        @keyframes heroFadeIn{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes scrollDown{0%{transform:translateY(-100%);opacity:0}30%{opacity:1}100%{transform:translateY(300%);opacity:0}}
        .reveal{opacity:0;transform:translateY(30px);transition:opacity 0.8s ease,transform 0.8s ease}
        .reveal.visible{opacity:1;transform:translateY(0)}
        .svc-card::before{content:'';position:absolute;inset:0;border-radius:20px;
          background:radial-gradient(600px circle at var(--mx,50%) var(--my,50%),rgba(0,229,255,0.06),transparent 40%);
          opacity:0;transition:opacity 0.4s;pointer-events:none}
        .svc-card:hover::before{opacity:1}
      `}</style>
    </>
  );
};

export default Home;








