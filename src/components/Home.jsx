import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react"; // nice arrow icon

export default function Home() {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center text-center relative"
    >
      {/* Darker Tailwind gradient background */}
      <div className="absolute inset-0 -z-10 blur-3xl bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 opacity-80"></div>

      {/* Intro */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-400 bg-clip-text text-transparent leading-relaxed"
      >
        Hi, I’m <span className="whitespace-nowrap">Elakkiya</span>
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="mt-4 text-xl md:text-2xl font-medium bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent"
      >
        Debugging Life, Compiling Dreams
      </motion.p>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 flex flex-col items-center"
      >
        <p className="text-sm text-gray-300 mb-2">Scroll down</p>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="w-6 h-6 text-pink-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
