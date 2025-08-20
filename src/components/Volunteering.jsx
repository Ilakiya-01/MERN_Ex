export default function Volunteering() {
  const experiences = [
    {
      role: "Webmaster – IEEE GCT",
      desc: "Serving as Webmaster on the IEEE GCT board, responsible for managing the organization's online presence and web-related activities.",
    },
    {
      role: "eYantra Robotics Competition",
      desc: "Leaded a team of four in developing an Ecomender bot that assesses system sustainability, communicates repair needs wirelessly to the ecocenter, and autonomously repairs systems by retrieving components from a resource depot.",
    },

    {
      role: "Robotics Squad Member – IEEE GCT",
      desc: "Active member of the Robotics Squad in IEEE GCT, focusing on robotics projects and research.",
    },

    {
      role: "Placement Representative",
      desc: "Placement representative of B.Tech Information Technology 2026 Batch.",
    },
    {
      role: "Decom Head",
      desc: "Decom Head of B.Tech Information Technology 2026 Batch.",
    },
  ];

  return (
    <section
      id="volunteering"
      className="py-20 bg-gradient-to-b from-yellow-50 to-pink-50"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Volunteering
        </h2>

        <div className="relative border-l-4 border-purple-400 pl-6 space-y-10">
          {experiences.map((exp, i) => (
            <div key={i} className="relative">
              {/* Dot */}
              <span className="absolute -left-3 top-2 w-6 h-6 bg-purple-400 rounded-full border-4 border-white"></span>

              {/* Content */}
              <div className="bg-white shadow-md rounded-xl p-5 hover:shadow-xl transition transform hover:translate-x-2">
                <h3 className="text-lg font-semibold text-purple-700">
                  {exp.role}
                </h3>
                <p className="text-gray-600 mt-2">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
