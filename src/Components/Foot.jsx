// // src/components/Footer.jsx
// "use client";
// import { motion } from "framer-motion";
// import { FaInstagram, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
// import owlLogo from "../assets/logo.jpeg"; // replace with Owl AI logo

// export default function Footer() {
//   return (
//     <footer className="bg-[#0b0f1a] text-white py-10">
//       <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
//         {/* Company Info */}
//         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
//           <div className="flex items-center space-x-2">
//             <img src={owlLogo} alt="Rag Nexus Logo" className="h-10 w-10" />
//             <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-yellow-500">
//               Rag Nexus
//             </span>
//           </div>
//           <p className="mt-4 text-gray-300 max-w-xs">
//             Redefining EdTech for students and freshers—learn in-demand skills, complete virtual internships, and earn certificates that matter.
//           </p>
//           <p className="mt-4 text-gray-500 text-sm">© 2025 Rag Nexus. All rights reserved.</p>
//           <div className="flex space-x-4 mt-4">
//             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin size={22} /></a>
//             <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram size={22} /></a>
//             <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter size={22} /></a>
//             <a href="https://wa.me/919025047116" target="_blank" rel="noopener noreferrer"><FaWhatsapp size={22} /></a>
//           </div>
//         </motion.div>

//         {/* Quick Links */}
//         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
//           <h4 className="font-semibold mb-4">Quick Links</h4>
//           <ul className="space-y-2 text-gray-300">
//             <li><a href="/">Home</a></li>
//             <li><a href="#about">ABOUT</a></li>
//             <li><a href="#services">SERVICES</a></li>
//             <li><a href="#social">SOCIAL</a></li>
            
//              <li><a href="#contact">CONTACT</a></li>
//           </ul>
//         </motion.div>

//         {/* Contact Info */}
//         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
//           <h4 className="font-semibold mb-4">Get in Touch</h4>
//           <p className="flex items-center space-x-2"><span>📧</span><span>hello@owlai.com</span></p>
//           <p className="flex items-center space-x-2"><span>📞</span><span>+91 63695 48380</span></p>
//           <p className="mt-4 text-gray-400 text-sm">
//             Self-paced learning. Real internships. Flexible schedules. Learn. Intern. Grow.
//           </p>
//         </motion.div>
//       </div>
//     </footer>
//   );
// }
"use client";
import { motion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import ragLogo from "../assets/download.png"; // replace with Rag Nexus logo

export default function Footer() {
  return (
    <footer className="bg-[#0b0f1a] text-white py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3">
            <img src={ragLogo} alt="Rag Nexus Logo" className="h-12 w-12 rounded-full" />
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-400">
              Rag Nexus
            </span>
          </div>
          <p className="mt-4 text-gray-300 max-w-xs">
            Building modern software solutions—web, mobile, and cloud applications that scale for your business.
          </p>
          <p className="mt-4 text-gray-500 text-sm">© 2025 Rag Nexus. All rights reserved.</p>
          <div className="flex space-x-4 mt-4">
            <a href="https://linkedin.com/company/ragnexus" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition"><FaLinkedin size={22} /></a>
            <a href="https://instagram.com/ragnexus_official" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition"><FaInstagram size={22} /></a>
            <a href="https://twitter.com/ragnexus" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition"><FaTwitter size={22} /></a>
            <a href="https://wa.me/919025047116" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition"><FaWhatsapp size={22} /></a>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h4 className="font-semibold mb-4 text-gray-200">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="#about" className="hover:text-white transition">About</a></li>
            <li><a href="#services" className="hover:text-white transition">Services</a></li>
            <li><a href="#social" className="hover:text-white transition">Social</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h4 className="font-semibold mb-4 text-gray-200">Get in Touch</h4>
          <p className="flex items-center space-x-2 text-gray-400"><span>📧</span><span>contact.ragnexus@gmail.com</span></p>
          <p className="flex items-center space-x-2 text-gray-400 mt-2"><span>📞</span><span>+91 6369548380 , +91 961211458 </span></p>
          <p className="mt-4 text-gray-500 text-sm">
            We provide professional software solutions that are scalable, secure, and modern.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
