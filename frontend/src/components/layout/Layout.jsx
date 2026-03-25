// import Navbar from "./Navbar";
// import Footer from "./Footer";


// const Layout = ({ children }) => {
//   return (
//     <div className="min-h-screen bg-[#05060f] text-gray-200">
//       <Navbar />
      
//       {children}
//     </div>
//   );
// };

// export default Layout;

// import Navbar from "./Navbar";
// import Footer from "./Footer";

// const Layout = ({ children }) => {
//   return (
//     <div className="min-h-screen bg-[#05060f] text-gray-200 flex flex-col">
      
//       <Navbar />

//       {/* Main Content */}
//       <main className="flex-grow">
//         {children}
//       </main>

//       {/* Footer */}
//       <Footer />

//     </div>
//   );
// };

// export default Layout;








// import Navbar from "./Navbar";
// import Footer from "./Footer";
// import { useLocation } from "react-router-dom";

// const Layout = ({ children }) => {
//   const location = useLocation();

//   const isHome = location.pathname === "/";

//   return (
//     <div className="min-h-screen bg-[#05060f] text-gray-200 flex flex-col">
      
//       <Navbar />

//       <main className="flex-grow">
//         {children}
//       </main>

//       {isHome && <Footer />}

//     </div>
//   );
// };

// export default Layout;




import Navbar from "./Navbar";
import Footer from "./Footer";
import { useLocation } from "react-router-dom";

const Layout = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen bg-base text-textPrimary flex flex-col relative">

      {/* Subtle Global Glow Layer */}
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-primary/5 blur-3xl rounded-full pointer-events-none"></div>

      <Navbar />

      <main className="flex-grow relative z-10">
        {children}
      </main>

      {isHome && <Footer />}

    </div>
  );
};

export default Layout;



