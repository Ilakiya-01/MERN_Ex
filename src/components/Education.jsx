import { motion } from "framer-motion";

export default function Education() {
  const educationList = [
    {
      year: "2022 - 2026",
      institution: "Government College Of Technology , Coimbatore",
      degree: "B.Tech in IT",
      description:
        "Focusing on software development and Machine Learning . Currently holding 8.7 CGPA",
    },
    {
      year: "2019 - 2021",
      institution: "Jayam  Vidhyalaya Matric. Hr . Sec school , Harur",
      degree: "Higher Secondary School",
      description:
        "Completed higher secondary education with 97% grades in science.",
    },
    {
      year: "2018 - 2019",
      institution: "Marutham Matric. Hr. Sec school , Morappur",
      degree: "SSLC",
      description: "My first step in the education path, completed with 98%",
    },
  ];

  return (
    <section
      id="education"
      className="relative py-20 bg-gradient-to-b from-purple-50 via-pink-50 to-white overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 relative">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Education
        </h2>

        <div className="flex flex-col space-y-16">
          {educationList.map((edu, index) => (
            <motion.div
              key={index}
              className="relative bg-white rounded-xl shadow-xl p-6 hover:scale-105 transition-transform duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
            >
              <p className="text-purple-500 font-semibold mb-2">{edu.year}</p>
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                {edu.institution}
              </h3>
              <h4 className="text-gray-600 mb-2">{edu.degree}</h4>
              <p className="text-gray-700">{edu.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background color blobs */}
      <motion.div
        className="absolute top-0 left-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        animate={{ y: [0, -20, 0], x: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      ></motion.div>
      <motion.div
        className="absolute bottom-0 right-0 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        animate={{ y: [0, 15, 0], x: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      ></motion.div>
      <motion.div
        className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25"
        animate={{ y: [0, 10, 0], x: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      ></motion.div>
    </section>
  );
}
