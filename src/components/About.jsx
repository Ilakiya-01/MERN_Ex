import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 bg-gradient-to-b from-white via-blue-50 to-purple-50 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-center gap-10 px-4">
        {/* Profile Image with subtle pop animation */}
        <motion.div
          className="flex-shrink-0"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/profile.jpeg"
            alt="Elakkiya"
            className="w-64 h-64 rounded-full shadow-xl object-cover mx-auto md:mx-0"
          />
        </motion.div>

        {/* About Text with fade-in animation */}
        <motion.div
          className="text-center md:text-left"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-gray-800">About Me</h2>
          <p className="text-lg text-gray-700 mb-4 leading-relaxed">
            I was born in 2004. Lately, I started wondering how people spent
            time with their laptops, exploring and creating back then. This
            curiosity sparked my journey.
          </p>
          <p className="text-lg text-gray-700 mb-4 leading-relaxed">
            After completing my higher secondary, I got plenty of time to
            question what really drives a career in technology. I pursued
            engineering with big dreams. From day one, I focused on learning
            what I truly needed.
          </p>
          <p className="text-lg text-gray-700 mb-4 leading-relaxed">
            I engaged in hackathons, workshops, competitions, and various tech
            clubs, and finally got selected into the IEEE Squad, where I learned
            valuable tech stacks. Along the way, I also developed leadership
            skills as a placement representative and DECOM head of my IT batch,
            leading teams while executing projects.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Today, I continue learning and applying my skills to build practical
            solutions. I aim to contribute effectively to projects and teams,
            creating technology that is reliable, useful, and safe for everyone.
          </p>
        </motion.div>
      </div>

      {/* Optional subtle background blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
    </section>
  );
}
