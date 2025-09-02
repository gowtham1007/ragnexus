// "use client";
// import { motion } from "framer-motion";
// import gsap from "gsap";
// import {
//   BarChart3,
//   Brain,
//   Code,
//   Megaphone,
//   Palette,
//   Rocket,
//   Search,
//   Settings,
//   ShoppingCart,
//   Smartphone,
//   Table,
// } from "lucide-react";
// import { useEffect, useRef } from "react";

// const services = [
//   { icon: <Code size={28} />, title: "Web Development", description: "Custom websites built with modern technologies for optimal performance and user experience." },
//   { icon: <Smartphone size={28} />, title: "Mobile Applications", description: "Responsive mobile apps that provide seamless experiences across all devices and platforms." },
//   { icon: <Palette size={28} />, title: "UI/UX Design", description: "Beautiful, intuitive designs that enhance user engagement and drive business results." },
//   { icon: <Search size={28} />, title: "SEO Optimization", description: "Boost your online visibility and drive organic traffic with our proven SEO strategies." },
//   { icon: <ShoppingCart size={28} />, title: "E-commerce Solutions", description: "Complete online stores with secure payment systems and inventory management." },
//   { icon: <Settings size={28} />, title: "Maintenance & Support", description: "Ongoing website maintenance and technical support to keep your business running smoothly." },
//   { icon: <Megaphone size={28} />, title: "Digital Marketing", description: "Strategic campaigns to increase brand awareness, engagement, and conversions." },
//   { icon: <BarChart3 size={28} />, title: "Data Analyst", description: "Data-driven insights to help you make informed business decisions and improve performance." },
//   { icon: <BarChart3 size={28} />, title: "Data Analytics", description: "Analyze datasets, visualize results, and extract insights to drive smarter decisions." },
//   { icon: <Code size={28} />, title: "Python", description: "Learn Python from fundamentals to projects: scripting, automation, and data workflows." },
//   { icon: <BarChart3 size={28} />, title: "Power BI", description: "Create interactive dashboards and BI reports for real business scenarios." },
//   { icon: <Table size={28} />, title: "Excel", description: "Master functions, pivot tables, and data modeling for professional reporting." },
//   { icon: <Brain size={28} />, title: "AI", description: "Explore AI concepts and apply machine learning techniques to practical problems." },
// ];

// export default function ServicesSection() {
//   const starsRef = useRef(null);
//   const rocketsRef = useRef([]);

//   useEffect(() => {
//     // Floating + blinking stars ✨
//     if (starsRef.current) {
//       const stars = starsRef.current.querySelectorAll(".star");

//       gsap.to(stars, {
//         y: -20,
//         repeat: -1,
//         yoyo: true,
//         duration: 3,
//         ease: "sine.inOut",
//         stagger: { amount: 2, from: "random" },
//       });

//       gsap.to(stars, {
//         opacity: 0,
//         repeat: -1,
//         yoyo: true,
//         duration: 1.5,
//         stagger: { amount: 3, from: "random" },
//       });
//     }

//     // Rocket bounce 🚀
//     rocketsRef.current.forEach((rocket, i) => {
//       if (rocket) {
//         gsap.to(rocket, {
//           y: -10,
//           repeat: -1,
//           yoyo: true,
//           duration: 2,
//           ease: "sine.inOut",
//           delay: i * 0.2,
//         });
//       }
//     });
//   }, []);

//   return (
//     <section className="relative py-20 overflow-hidden">
//       {/* Animated Gradient Background */}
//       <div className="absolute inset-0 bg-gradient-to-b from-purple-900 via-gray-900 to-black z-0 animate-pulse" />

//       {/* Stars Background ✨ */}
//       <div ref={starsRef} className="absolute inset-0 z-0">
//         {Array.from({ length: 60 }).map((_, i) => (
//           <div
//             key={i}
//             className="star absolute w-1 h-1 bg-white rounded-full"
//             style={{
//               top: `${Math.random() * 100}%`,
//               left: `${Math.random() * 100}%`,
//               opacity: Math.random() * 0.8 + 0.2,
//             }}
//           />
//         ))}
//       </div>

//       {/* Foreground Content */}
//       <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Heading */}
//         <motion.h2
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center text-3xl sm:text-4xl font-bold text-white"
//         >
//           Our <span className="text-purple-400">Services</span>
//         </motion.h2>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.6, delay: 0.2 }}
//           className="text-center text-gray-300 mt-3 max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2"
//         >
//           We provide comprehensive digital solutions to help your business
//           thrive in the digital landscape.
//         </motion.p>

//         {/* Service Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12">
//           {services.map((service, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: index * 0.05 }}
//               className="relative bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl transition flex flex-col hover:-translate-y-2 transform duration-300"
//             >
//               {/* Rocket inside card 🚀 */}
//               <div
//                 ref={(el) => (rocketsRef.current[index] = el)}
//                 className="absolute top-2 right-3 text-purple-500"
//               >
//                 <Rocket size={20} />
//               </div>

//               <div className="flex items-center justify-center w-12 h-12 mx-auto rounded-lg bg-purple-500 text-white mb-4">
//                 {service.icon}
//               </div>
//               <h3 className="font-bold text-base sm:text-lg mb-2">
//                 {service.title}
//               </h3>
//               <p className="text-gray-600 text-sm sm:text-base flex-1">
//                 {service.description}
//               </p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// "use client";
// import { motion } from "framer-motion";
// import gsap from "gsap";
// import {
//   BarChart3,
//   Brain,
//   Code,
//   Megaphone,
//   Palette,
//   Smartphone
// } from "lucide-react";
// import { useEffect, useRef } from "react";

// const services = [
//   { icon: <Code size={28} />, title: "Web Development", description: "Modern web solutions for seamless user experiences.", category: "webMobile" },
//   { icon: <Smartphone size={28} />, title: "Mobile Applications", description: "Apps optimized for all devices with smooth performance.", category: "webMobile" },
//   { icon: <Palette size={28} />, title: "UI/UX Design", description: "Intuitive interfaces that delight users and boost engagement.", category: "design" },
//   { icon: <Megaphone size={28} />, title: "Digital Marketing", description: "Campaigns to grow your audience and increase conversions.", category: "marketing" },
//   { icon: <BarChart3 size={28} />, title: "Data Analytics", description: "Visualize and analyze data for smarter business decisions.", category: "data" },
//   { icon: <Brain size={28} />, title: "AI Models", description: "Leverage machine learning for real-world solutions.", category: "ai" },
// ];

// export default function ServicesSection() {
//   const refs = useRef([]);

//   // Generate 30 bubbles with random properties
//   const bubbles = Array.from({ length: 30 }).map(() => ({
//     size: Math.random() * 25 + 10,          // 10-35px
//     top: Math.random() * 100,              // percentage
//     left: Math.random() * 100,             // percentage
//     delay: Math.random() * 2,              // animation delay
//     xDistance: Math.random() * 30 + 10,    // horizontal movement
//     yDistance: Math.random() * 30 + 10,    // vertical movement
//     duration: Math.random() * 4 + 3,       // 3-7s
//     color: `rgba(156, 163, 175, ${Math.random() * 0.4 + 0.2})`, // subtle grey-purple
//   }));

//   useEffect(() => {
//     services.forEach((service, index) => {
//       const el = refs.current[index];
//       if (!el) return;

//       switch (service.category) {
//         case "webMobile":
//           gsap.fromTo(el, { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power2.out", delay: index * 0.2 });
//           break;
//         case "design":
//           gsap.fromTo(el, { rotation: -10, opacity: 0 }, { rotation: 0, opacity: 1, duration: 1, ease: "elastic.out(1, 0.5)", delay: index * 0.2 });
//           break;
//         case "marketing":
//           gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "bounce.out", delay: index * 0.2 });
//           break;
//         case "data":
//           gsap.fromTo(el, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.7)", delay: index * 0.2 });
//           break;
//         case "ai":
//           gsap.fromTo(el, { rotationY: 90, opacity: 0 }, { rotationY: 0, opacity: 1, duration: 1.2, ease: "power2.out", delay: index * 0.2 });
//           break;
//       }
//     });
//   }, []);

//   return (
//     <section className="relative py-20 overflow-hidden">
//       {/* Animated gradient background */}
//       <motion.div
//         animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
//         transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//         className="absolute inset-0 bg-gradient-to-r from-purple-900 via-indigo-900 to-black bg-[length:200%_200%]"
//       />

//       {/* Floating stars with multi-direction movement */}
//       {Array.from({ length: 40 }).map((_, i) => (
//         <motion.div
//           key={`star-${i}`}
//           initial={{ x: Math.random() * 100 + "%", y: Math.random() * 100 + "%" }}
//           animate={{
//             x: [
//               `${Math.random() * 100}%`,
//               `${Math.random() * 100}%`,
//               `${Math.random() * 100}%`
//             ],
//             y: [
//               `${Math.random() * 100}%`,
//               `${Math.random() * 100}%`,
//               `${Math.random() * 100}%`
//             ],
//             opacity: [0, 1, 0]
//           }}
//           transition={{
//             duration: Math.random() * 15 + 10,
//             repeat: Infinity,
//             ease: "easeInOut",
//             delay: Math.random() * 5
//           }}
//           className="absolute w-1 h-1 bg-white rounded-full"
//         />
//       ))}

//       {/* Floating bubbles with multi-direction movement */}
//       {bubbles.map((bubble, i) => (
//         <motion.div
//           key={`bubble-${i}`}
//           initial={{ x: bubble.left + "%", y: bubble.top + "%", scale: bubble.size / 20 }}
//           animate={{
//             x: [
//               bubble.left,
//               bubble.left + bubble.xDistance,
//               bubble.left - bubble.xDistance,
//               bubble.left
//             ],
//             y: [
//               bubble.top,
//               bubble.top - bubble.yDistance,
//               bubble.top + bubble.yDistance,
//               bubble.top
//             ]
//           }}
//           transition={{
//             duration: bubble.duration,
//             repeat: Infinity,
//             ease: "easeInOut",
//             delay: bubble.delay
//           }}
//           className="absolute rounded-full"
//           style={{
//             width: bubble.size,
//             height: bubble.size,
//             backgroundColor: bubble.color
//           }}
//         />
//       ))}

//       {/* Foreground content */}
//       <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.h2
//           initial={{ y: -30, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.8 }}
//           className="text-center text-4xl font-bold text-white mb-3"
//         >
//           Our <span className="text-purple-400">Specialized Services</span>
//         </motion.h2>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//           className="text-center text-gray-300 max-w-2xl mx-auto mb-12"
//         >
//           We focus on the key areas that drive digital success: Web & Mobile Development, Data Analysis, Digital Marketing, UI/UX, and AI.
//         </motion.p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               ref={(el) => (refs.current[index] = el)}
//               className="bg-gray-800 hover:bg-purple-800 text-white p-6 rounded-2xl shadow-lg flex flex-col items-center text-center transform transition-all duration-300"
//             >
//               <div className="mb-4 flex items-center justify-center w-16 h-16 bg-purple-600 rounded-full text-white text-2xl">
//                 {service.icon}
//               </div>
//               <h3 className="font-bold text-xl mb-2">{service.title}</h3>
//               <p className="text-gray-300">{service.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";
import { motion } from "framer-motion";
import gsap from "gsap";
import {
  BarChart3,
  Brain,
  Code,
  Megaphone,
  Palette,
  Smartphone
} from "lucide-react";
import { useEffect, useRef } from "react";

const services = [
  { icon: <Code size={28} />, title: "Web Development", description: "Modern web solutions for seamless user experiences.", category: "webMobile" },
  { icon: <Smartphone size={28} />, title: "Mobile Applications", description: "Apps optimized for all devices with smooth performance.", category: "webMobile" },
  { icon: <Palette size={28} />, title: "UI/UX Design", description: "Intuitive interfaces that delight users and boost engagement.", category: "design" },
  { icon: <Megaphone size={28} />, title: "Digital Marketing", description: "Campaigns to grow your audience and increase conversions.", category: "marketing" },
  { icon: <BarChart3 size={28} />, title: "Data Analytics", description: "Visualize and analyze data for smarter business decisions.", category: "data" },
  { icon: <Brain size={28} />, title: "AI Models", description: "Leverage machine learning for real-world solutions.", category: "ai" },
];

// Generate bubbles and stars once
const generateBubbles = (count = 30) => Array.from({ length: count }).map(() => ({
  size: Math.random() * 25 + 10,
  top: Math.random() * 100,
  left: Math.random() * 100,
  delay: Math.random() * 2,
  xDistance: Math.random() * 30 + 10,
  yDistance: Math.random() * 30 + 10,
  duration: Math.random() * 4 + 3,
  color: `rgba(156, 163, 175, ${Math.random() * 0.4 + 0.2})`,
}));

const generateStars = (count = 40) => Array.from({ length: count }).map(() => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 15 + 10,
  delay: Math.random() * 5
}));

export default function ServicesSection() {
  const refs = useRef([]);
  const bubbles = useRef(generateBubbles());
  const stars = useRef(generateStars());

  useEffect(() => {
    const tl = gsap.timeline();
    
    services.forEach((service, i) => {
      const el = refs.current[i];
      if (!el) return;

      const common = { opacity: 1, duration: 1, delay: i * 0.2, ease: "power2.out" };

      switch (service.category) {
        case "webMobile":
          tl.fromTo(el, { x: -50, opacity: 0 }, { ...common, x: 0 });
          break;
        case "design":
          tl.fromTo(el, { rotation: -10, opacity: 0 }, { ...common, rotation: 0, ease: "elastic.out(1,0.5)" });
          break;
        case "marketing":
          tl.fromTo(el, { y: 30, opacity: 0 }, { ...common, y: 0, ease: "bounce.out" });
          break;
        case "data":
          tl.fromTo(el, { scale: 0.8, opacity: 0 }, { ...common, scale: 1, ease: "back.out(1.7)" });
          break;
        case "ai":
          tl.fromTo(el, { rotationY: 90, opacity: 0 }, { ...common, rotationY: 0, duration: 1.2 });
          break;
      }
    });
  }, []);

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Gradient background */}
      <motion.div
        animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-gradient-to-r from-purple-900 via-indigo-900 to-black bg-[length:200%_200%]"
      />

      {/* Stars */}
      {stars.current.map((star, i) => (
        <motion.div
          key={`star-${i}`}
          initial={{ x: `${star.x}%`, y: `${star.y}%` }}
          animate={{
            x: [`${star.x}%`, `${Math.random() * 100}%`, `${Math.random() * 100}%`],
            y: [`${star.y}%`, `${Math.random() * 100}%`, `${Math.random() * 100}%`],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: star.duration, repeat: Infinity, ease: "easeInOut", delay: star.delay }}
          className="absolute w-1 h-1 bg-white rounded-full"
        />
      ))}

      {/* Bubbles */}
      {bubbles.current.map((bubble, i) => (
        <motion.div
          key={`bubble-${i}`}
          initial={{ x: bubble.left + "%", y: bubble.top + "%", scale: bubble.size / 20 }}
          animate={{
            x: [bubble.left, bubble.left + bubble.xDistance, bubble.left - bubble.xDistance, bubble.left],
            y: [bubble.top, bubble.top - bubble.yDistance, bubble.top + bubble.yDistance, bubble.top],
          }}
          transition={{ duration: bubble.duration, repeat: Infinity, ease: "easeInOut", delay: bubble.delay }}
          className="absolute rounded-full"
          style={{ width: bubble.size, height: bubble.size, backgroundColor: bubble.color }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center text-4xl font-bold text-white mb-3"
        >
          Our <span className="text-purple-400">Specialized Services</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-gray-300 max-w-2xl mx-auto mb-12"
        >
          We focus on the key areas that drive digital success: Web & Mobile Development, Data Analysis, Digital Marketing, UI/UX, and AI.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
          {services.map((service, i) => (
            <div
              key={i}
              ref={(el) => (refs.current[i] = el)}
              className="bg-gray-800 hover:bg-purple-800 text-white p-6 rounded-2xl shadow-lg flex flex-col items-center text-center transform transition-all duration-300"
            >
              <div className="mb-4 flex items-center justify-center w-16 h-16 bg-purple-600 rounded-full text-white text-2xl">
                {service.icon}
              </div>
              <h3 className="font-bold text-xl mb-2">{service.title}</h3>
              <p className="text-gray-300">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
