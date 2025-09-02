// "use client";
// import { motion } from "framer-motion";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useEffect, useRef } from "react";

// gsap.registerPlugin(ScrollTrigger);

// export default function AboutSection() {
//   const aboutRefs = useRef([]);

//   useEffect(() => {
//     gsap.fromTo(
//       aboutRefs.current,
//       { opacity: 0, y: 80 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 1,
//         ease: "power3.out",
//         stagger: 0.3,
//         scrollTrigger: {
//           trigger: "#about",
//           start: "top 80%", // when section enters viewport
//         },
//       }
//     );
//   }, []);

//   return (
//     <section id="about" className="w-full">
//       {/* White Section */}
//       <div className="w-full py-20 bg-white shadow-inner">
//         <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           {/* Left: Image */}
//           <motion.div
//             initial={{ opacity: 0, x: -100 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1, ease: "easeOut" }}
//             viewport={{ once: true }}
//             className="flex justify-center"
//           >
//             <img
//               src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//               alt="About Owl AI"
//               className="w-72 lg:w-96 drop-shadow-2xl hover:scale-105 transition-transform duration-300"
//             />
//           </motion.div>

//           {/* Right: Text */}
//           <div className="space-y-6 text-gray-800">
//             <h2
//               ref={(el) => (aboutRefs.current[0] = el)}
//               className="text-3xl lg:text-4xl font-extrabold text-gray-900"
//             >
//               🧠 Overview for <span className="text-purple-700">Owl AI</span>
//             </h2>

//             <p ref={(el) => (aboutRefs.current[1] = el)}>
//               Owl AI is an EdTech startup focused on redefining how students,
//               learners, and freshers gain experience.
//             </p>

//             <p ref={(el) => (aboutRefs.current[2] = el)}>
//               We offer self-paced, virtual internships combined with curated
//               learning content — empowering individuals to build real-world
//               skills, complete guided tasks, and earn meaningful certificates.
//             </p>

//             <p ref={(el) => (aboutRefs.current[3] = el)}>
//               Our mission is to make quality education and practical exposure
//               accessible and affordable for every learner.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Grey Section with Elevation */}
//       <div className="w-full py-20 bg-gray-50 relative z-10 shadow-lg">
//         <div className="container mx-auto px-6 lg:px-20">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 1, ease: "easeOut" }}
//             viewport={{ once: true }}
//             className="bg-white p-8 rounded-3xl shadow-2xl space-y-6"
//           >
//             <p ref={(el) => (aboutRefs.current[4] = el)}>
//               Whether you’re a student exploring your career path, a fresher
//               looking to strengthen your resume, or someone eager to gain
//               hands-on tech experience —{" "}
//               <span className="font-semibold text-purple-700">
//                 Owl AI is built for you.
//               </span>
//             </p>

//             {/* What We Offer */}
//             <div ref={(el) => (aboutRefs.current[5] = el)}>
//               <h3 className="text-2xl font-bold text-purple-700 mb-4">
//                 🔹 What We Offer:
//               </h3>
//               <ul className="list-disc list-inside space-y-2 text-gray-700">
//                 <li>Self-paced learning modules with real internship tasks</li>
//                 <li>
//                   Hands-on projects in Data Analytics, Python, Power BI, Excel,
//                   AI, and more
//                 </li>
//                 <li>Internship certificates on successful completion</li>
//                 <li>Flexible schedules for students & freshers</li>
//               </ul>
//             </div>

//             <p
//               ref={(el) => (aboutRefs.current[6] = el)}
//               className="text-xl font-semibold text-gray-900 text-center"
//             >
//               Learn. Intern. Grow. – with{" "}
//               <span className="text-purple-700">Owl AI</span>.
//             </p>

//             <motion.p
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//               className="text-center text-gray-700"
//             >
//               📩 Reach out for collaborations, partnerships, or internship
//               opportunities.
//             </motion.p>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const aboutRefs = useRef([]);
  const serviceRefs = useRef([]);

  useEffect(() => {
    // GSAP staggered 3D animation for text
    gsap.fromTo(
      aboutRefs.current,
      { opacity: 0, y: 120, rotateX: -20, transformPerspective: 600 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.3,
        scrollTrigger: {
          trigger: "#about",
          start: "top 85%",
        },
      }
    );

    // Floating icons animation
    gsap.utils.toArray('.floating-icon').forEach((icon) => {
      gsap.to(icon, {
        y: Math.random() * 40 - 20,
        x: Math.random() * 40 - 20,
        rotation: Math.random() * 30 - 15,
        repeat: -1,
        yoyo: true,
        duration: 4 + Math.random() * 3,
        ease: "sine.inOut",
      });
    });

    // Right-side image animation
    gsap.fromTo(
      '.about-image',
      { opacity: 0, x: 150, rotateY: 20, scale: 0.8, transformPerspective: 800 },
      {
        opacity: 1,
        x: 0,
        rotateY: 0,
        scale: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top 80%',
        },
      }
    );

    // GSAP 3D animation for service cards
    gsap.fromTo(
      serviceRefs.current,
      { opacity: 0, y: 60, rotateX: -15, rotateY: 15, scale: 0.8, transformPerspective: 600 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#services",
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section id="about" className="w-full bg-gray-900 text-white relative overflow-hidden">
      {/* Floating Icons */}
      <div className="absolute top-10 left-10 w-6 h-6 bg-purple-600 rounded-full floating-icon opacity-50"></div>
      <div className="absolute top-1/3 right-20 w-8 h-8 bg-pink-500 rounded-full floating-icon opacity-50"></div>
      <div className="absolute bottom-20 left-1/4 w-5 h-5 bg-indigo-500 rounded-full floating-icon opacity-50"></div>

      {/* Main Dark Section */}
      <div className="w-full py-24">
        <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-10 order-2 lg:order-1">
            <h2
              ref={(el) => (aboutRefs.current[0] = el)}
              className="text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-lg"
              style={{ background: 'linear-gradient(90deg, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}
            >
              🚀 About <span className="text-purple-400">Rag Nexus</span>
            </h2>

            <p ref={(el) => (aboutRefs.current[1] = el)} className="text-lg lg:text-xl font-bold text-gray-200">
              Rag Nexus is a <strong>software development company</strong> crafting cutting-edge, scalable digital solutions.
            </p>

            <p ref={(el) => (aboutRefs.current[2] = el)} className="text-lg lg:text-xl font-bold text-gray-300">
              From <strong>web & mobile apps</strong> to <strong>enterprise software</strong>, we empower businesses to innovate and lead.
            </p>

            <p ref={(el) => (aboutRefs.current[3] = el)} className="text-lg lg:text-xl font-bold text-gray-400">
              Our mission: Transforming ideas into impactful, future-ready digital products.
            </p>
          </div>

          {/* Right: Image */}
          <motion.div
            className="about-image order-1 lg:order-2 flex justify-center relative z-20"
            initial={{ opacity: 0, x: 150, scale: 0.8, rotateY: 20 }}
            whileInView={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/906/906349.png"
              alt="About Rag Nexus"
              className="w-80 lg:w-[28rem] drop-shadow-[0_0_35px_rgba(128,0,255,0.5)] hover:scale-110 transition-transform duration-500"
            />
          </motion.div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="w-full py-24 bg-gray-800 relative">
        {/* Floating icons inside services */}
        <div className="absolute top-10 right-10 w-6 h-6 bg-purple-500 rounded-full floating-icon opacity-40"></div>
        <div className="absolute bottom-10 left-20 w-5 h-5 bg-pink-400 rounded-full floating-icon opacity-30"></div>

        <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 gap-12">
          {[
            "Custom Web & Mobile Application Development",
            "Cloud & Enterprise Software Solutions",
            "UI/UX Design & Digital Product Strategy",
            "AI-Powered & Data-Driven Solutions",
            "Ongoing Support & Product Scaling",
          ].map((item, index) => (
            <motion.div
              key={index}
              ref={(el) => (serviceRefs.current[index] = el)}
              className="bg-gray-900 p-8 rounded-3xl shadow-2xl border border-purple-700 text-gray-300 font-bold text-xl lg:text-2xl"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              🔹 {item}
            </motion.div>
          ))}

          <p
            ref={(el) => (aboutRefs.current[6] = el)}
            className="text-2xl lg:text-3xl font-extrabold text-center text-purple-400 tracking-wide mt-10"
          >
            Innovate. Build. Scale. – with <span className="text-pink-400">Rag Nexus</span>.
          </p>

          <motion.p
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center text-gray-300 font-bold text-lg"
          >
            📩 Get in touch for collaborations, partnerships, or project discussions.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
