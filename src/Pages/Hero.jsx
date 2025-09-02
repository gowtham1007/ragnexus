// import { gsap } from "gsap";
// import { useEffect, useRef } from "react";

// export default function Hero() {
//   const titleRef = useRef(null);
//   const para1Ref = useRef(null);
//   const para2Ref = useRef(null);
//   const btnsRef = useRef(null);
//   const imgRef = useRef(null);
//   const bookRef = useRef(null);

//   // Bubble refs
//   const bubbleTopRightRef = useRef(null);
//   const bubbleBottomLeftRef = useRef(null);

//   useEffect(() => {
//     const tl = gsap.timeline();

//     tl.fromTo(
//       titleRef.current,
//       { opacity: 0, y: -50 },
//       { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
//     )
//       .fromTo(
//         para1Ref.current,
//         { opacity: 0, x: -80 },
//         { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
//         "-=0.4"
//       )
//       .fromTo(
//         para2Ref.current,
//         { opacity: 0, x: 80 },
//         { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
//         "-=0.4"
//       )
//       .fromTo(
//         btnsRef.current,
//         { opacity: 0, y: 60 },
//         { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
//         "-=0.3"
//       );

//     gsap.fromTo(
//       imgRef.current,
//       { opacity: 0, x: 100 },
//       { opacity: 1, x: 0, duration: 1, delay: 0.5, ease: "power3.out" }
//     );

//     gsap.fromTo(
//       bookRef.current,
//       { y: 0, rotate: -2 },
//       {
//         y: -16,
//         rotate: 2,
//         repeat: -1,
//         yoyo: true,
//         ease: "sine.inOut",
//         duration: 2.2,
//       }
//     );

//     gsap.to(bubbleTopRightRef.current, {
//       y: -10,
//       scale: 1.08,
//       duration: 2,
//       repeat: 2,
//       yoyo: true,
//       ease: "sine.inOut",
//     });

//     gsap.to(bubbleBottomLeftRef.current, {
//       x: -40,
//       scale: 1.12,
//       duration: 2,
//       repeat: 5,
//       yoyo: true,
//       ease: "sine.inOut",
//     });
//   }, []);

//   return (
//     <section
//       className="
//         relative overflow-hidden
//         w-full min-h-screen flex items-center
//         bg-gradient-to-r from-white to-gray-200
//       "
//     >
//       {/* Background bubbles */}
//       <div
//         ref={bubbleTopRightRef}
//         className="pointer-events-none absolute -right-[15rem] -top-[15rem] w-[40rem] h-[40rem] rounded-full bg-gradient-to-tr from-purple-400 to-pink-300 opacity-20 z-0"
//       />
//       <div
//         ref={bubbleBottomLeftRef}
//         className="pointer-events-none absolute -left-[18rem] bottom-[-18rem] w-[42rem] h-[42rem] rounded-full bg-gradient-to-tr from-gray-400 to-purple-400 opacity-20 z-0"
//       />

//       {/* Content */}
//       <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 px-6 lg:px-20 relative z-20">
//         {/* Left: Text */}
//         <div className="flex flex-col justify-center space-y-6">
//           <h1
//             ref={titleRef}
//             className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight drop-shadow-sm"
//           >
//             Redefining Learning with{" "}
//             <span className="text-purple-700">Owl AI</span>
//           </h1>

//           <p
//             ref={para1Ref}
//             className="text-lg lg:text-xl text-gray-900 leading-relaxed max-w-2xl drop-shadow-sm"
//           >
//             Owl AI is an EdTech startup offering self-paced, virtual internships
//             with curated learning content — empowering learners to gain
//             real-world skills, complete guided tasks, and earn meaningful
//             certificates.
//           </p>

//           <p ref={para2Ref} className="text-base text-gray-800 drop-shadow-sm">
//             Accessible. Affordable. Practical exposure for every learner.
//           </p>

//           <div ref={btnsRef} className="flex flex-col sm:flex-row gap-4 pt-2">
//             <a
//               href="#git"
//               className="px-6 py-3 rounded-full bg-purple-600 text-white font-semibold shadow-md hover:bg-purple-700 transition"
//             >
//               Get Started →
//             </a>
//             <a
//               href="#offers"
//               className="px-6 py-3 rounded-full border-2 border-purple-600 text-purple-700 font-semibold hover:bg-purple-600 hover:text-white transition"
//             >
//               Explore Internships
//             </a>
//           </div>
//         </div>

//         {/* Right: Images */}
//         <div className="relative flex justify-center items-center">
//           <img
//             ref={imgRef}
//             src="https://cdn-icons-png.flaticon.com/512/2920/2920277.png"
//             alt="Computer"
//             className="w-64 lg:w-80 drop-shadow-2xl relative z-10"
//           />
//           <img
//             ref={bookRef}
//             src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
//             alt="Books"
//             className="w-24 lg:w-28 absolute -top-4 right-4 drop-shadow-xl z-10"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

export default function Hero() {
  const titleRef = useRef(null);
  const para1Ref = useRef(null);
  const para2Ref = useRef(null);
  const btnsRef = useRef(null);
  const imgRef = useRef(null);
  const bookRef = useRef(null);

  const bubbleTopRightRef = useRef(null);
  const bubbleBottomLeftRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Animate text with 3D depth
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: -60, rotateX: -45, transformPerspective: 600 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1 }
    )
      .fromTo(
        para1Ref.current,
        { opacity: 0, x: -80, rotateY: 30, transformPerspective: 800 },
        { opacity: 1, x: 0, rotateY: 0, duration: 1 },
        "-=0.5"
      )
      .fromTo(
        para2Ref.current,
        { opacity: 0, x: 80, rotateY: -30, transformPerspective: 800 },
        { opacity: 1, x: 0, rotateY: 0, duration: 1 },
        "-=0.6"
      )
      .fromTo(
        btnsRef.current,
        { opacity: 0, y: 60, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9 },
        "-=0.5"
      );

    // Image with 3D pop-in
    gsap.fromTo(
      imgRef.current,
      { opacity: 0, scale: 0.8, rotateY: 30, transformPerspective: 1000 },
      { opacity: 1, scale: 1, rotateY: 0, duration: 1.2, delay: 0.3 }
    );

    // Floating book animation (3D hover effect)
    gsap.to(bookRef.current, {
      y: -16,
      rotateZ: 8,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Parallax bubble floating
    gsap.to(bubbleTopRightRef.current, {
      y: -50,
      x: 40,
      scale: 1.15,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(bubbleBottomLeftRef.current, {
      y: 60,
      x: -50,
      scale: 1.1,
      duration: 7,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Hero image hover tilt
    const heroImg = imgRef.current;
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * 20;
      gsap.to(heroImg, {
        rotateY: x,
        rotateX: -y,
        transformPerspective: 1200,
        ease: "power2.out",
        duration: 0.6,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      className="relative overflow-hidden w-full min-h-screen flex items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black"
    >
      {/* Background bubbles */}
      <div
        ref={bubbleTopRightRef}
        className="pointer-events-none absolute -right-[15rem] -top-[15rem] w-[40rem] h-[40rem] rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 opacity-30 blur-3xl z-0"
      />
      <div
        ref={bubbleBottomLeftRef}
        className="pointer-events-none absolute -left-[18rem] bottom-[-18rem] w-[42rem] h-[42rem] rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 opacity-30 blur-3xl z-0"
      />

      {/* Content */}
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 px-6 lg:px-20 relative z-20">
        {/* Left: Text */}
        <div className="flex flex-col justify-center space-y-6">
          <h1
            ref={titleRef}
            className="text-5xl lg:text-7xl font-extrabold text-white leading-tight drop-shadow-lg"
          >
            Empowering Businesses with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Next-Gen Solutions
            </span>
          </h1>

          <p
            ref={para1Ref}
            className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl drop-shadow-sm"
          >
            We specialize in <strong>Web Development</strong>,{" "}
            <strong>App Development</strong>,{" "}
            <strong>Digital Marketing</strong>, and{" "}
            <strong>Data Analysis</strong> — helping companies scale with
            innovative, data-driven solutions.
          </p>

          <p
            ref={para2Ref}
            className="text-base text-gray-400 drop-shadow-sm"
          >
            From strategy to execution, we transform ideas into reality with
            cutting-edge technology and result-oriented digital experiences.
          </p>

          <div ref={btnsRef} className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-purple-600 text-white font-semibold shadow-lg hover:bg-purple-700 hover:shadow-xl transition transform hover:scale-105"
            >
              Get Started →
            </a>
            <a
              href="#services"
              className="px-6 py-3 rounded-full border-2 border-purple-400 text-purple-400 font-semibold hover:bg-purple-600 hover:text-white transition transform hover:scale-105"
            >
              Explore Services
            </a>
          </div>
        </div>

        {/* Right: Images */}
        <div className="relative flex justify-center items-center perspective-[1200px]">
          <img
            ref={imgRef}
            src="https://www.bmosw.com/images/slider/5.png"
            alt="Computer"
            className="w-64 lg:w-96 drop-shadow-[0_0_25px_rgba(255,255,255,0.2)] relative z-10"
          />
          <img
            ref={bookRef}
            src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
            alt="Books"
            className="w-24 lg:w-28 absolute -top-6 right-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] z-10"
          />
        </div>
      </div>
    </section>
  );
}
