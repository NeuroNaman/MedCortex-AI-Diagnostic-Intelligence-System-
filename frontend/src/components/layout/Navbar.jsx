
// import { NavLink } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10 px-10 py-6 flex justify-between items-center">
      
//       <h1 className="text-2xl font-semibold tracking-wide text-white">
//         Healthcare AI
//       </h1>

//       <div className="flex gap-8 text-sm">
//         {[
//           { path: "/", name: "Home" },
//           { path: "/disease", name: "Disease" },
//           { path: "/heart", name: "Heart" },
//           { path: "/alzheimer", name: "Alzheimer" },
//           { path: "/medibot", name: "Medibot" },
//           { path: "/drug", name: "Drug" },
//         ].map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               isActive
//                 ? "text-purple-400 transition"
//                 : "text-gray-400 hover:text-white transition"
//             }
//           >
//             {item.name}
//           </NavLink>
//         ))}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// import { NavLink } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#022c22]/10 border-b border-emerald-900/30 px-10 py-6 flex justify-between items-center">
      
//       {/* Updated Logo: Made "AI" stand out with the emerald gradient */}
//       <h1 className="text-2xl font-bold tracking-wide text-white">
//         Healthcare{" "}
//         <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
//           AI
//         </span>
//       </h1>

//       <div className="flex gap-8 text-sm font-medium">
//         {[
//           { path: "/", name: "Home" },
//           { path: "/disease", name: "Disease" },
//           { path: "/heart", name: "Heart" },
//           { path: "/alzheimer", name: "Alzheimer" },
//           { path: "/medibot", name: "Medibot" },
//           { path: "/drug", name: "Drug" },
//         ].map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               isActive
//                 // Premium active state: Emerald green with a subtle neon glow
//                 ? "text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)] transition-all duration-300"
//                 // Premium hover state: Light green instead of stark white
//                 : "text-gray-400 hover:text-emerald-300 transition-all duration-300"
//             }
//           >
//             {item.name}
//           </NavLink>
//         ))}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  return (
    // Slightly darker backdrop so it separates cleanly from the scrolling particles
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#050f0a]/80 border-b border-emerald-900/30">
      
      {/* Constrained container for ultra-wide monitor scaling */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex justify-between items-center">
        
        {/* 1. Clickable Logo Group */}
        <Link to="/" className="flex items-center gap-3 group">
          {/* Subtle CSS Logo Icon */}
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_15px_rgba(52,211,153,0.4)] group-hover:scale-105 transition-transform">
            <span className="text-[#022c22] font-bold text-lg leading-none">H</span>
          </div>
          <h1 className="text-xl font-bold tracking-wide text-white group-hover:text-gray-200 transition-colors">
            Healthcare <span className="text-emerald-400">AI</span>
          </h1>
        </Link>

        {/* 2. Navigation Links (Hidden on small mobile screens, requires a hamburger menu later) */}
        <div className="hidden md:flex items-center gap-2">
          {[
            { path: "/", name: "Home" },
            { path: "/disease", name: "Disease" },
            { path: "/heart", name: "Heart" },
            { path: "/alzheimer", name: "Alzheimer" },
            { path: "/medibot", name: "Medibot" },
            { path: "/drug", name: "Drug" },
          ].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    // Premium active state: subtle background pill with border
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(52,211,153,0.05)]"
                    // Premium hover state: faint white background pill
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* 3. Call to Action (Standard SaaS Pattern) */}
        <div className="flex items-center gap-4">
          <button className="hidden lg:block text-sm font-medium text-gray-400 hover:text-white transition-colors">
            Sign In
          </button>
          <button className="px-5 py-2.5 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 hover:scale-105 transition-all rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            Dashboard
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;