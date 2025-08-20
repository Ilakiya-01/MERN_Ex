import React from "react";
import skills from "../data/skillsData"; // ✅ path to data file

export default function Learnings() {
  return (
    <section
      id="learnings"
      className="py-16 bg-gradient-to-br from-blue-50 via-pink-50 to-purple-100"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8 text-gray-800">Learnings</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center p-4 bg-white/80 backdrop-blur-md rounded-xl shadow hover:shadow-lg transition transform hover:scale-105"
            >
              <img
                src={skill.logo}
                alt={skill.name}
                className="w-12 h-12 object-contain mb-2"
              />
              <p className="text-sm font-medium text-gray-700">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
