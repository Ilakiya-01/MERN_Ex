import { Award } from "lucide-react";

export default function Certifications() {
  const certs = [
    {
      title: "Outstanding Mentee Award",
      org: "FFE sponsored by Amazon Future Engineer",
      link: "https://drive.google.com/drive/u/0/folders/16bahXtJFxqN4uq0rfb-1dGjDcfXvE4bv",
    },
    {
      title: "Supervised Machine Learning: Regression and Classification",
      org: "Coursera",
      link: "https://www.coursera.org/account/accomplishments/verify/CL1R5U6M7UVU",
    },
    {
      title: "Advanced Learning Algorithms",
      org: "Coursera",
      link: "https://www.coursera.org/account/accomplishments/certificate/8SKZBLEO8ZPD",
    },
  ];

  return (
    <section
      id="certifications"
      className="py-20 relative bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 overflow-hidden"
    >
      {/* Soft overlay for depth */}
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>

      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
          Certifications
        </h2>

        {/* Horizontal Scroll Wrapper */}
        <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
          {certs.map((cert, i) => (
            <a
              key={i}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-[300px] group relative bg-white rounded-2xl p-6 
              border border-gray-200 shadow-md hover:shadow-xl transition transform hover:-translate-y-2 flex-shrink-0"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-r from-indigo-300 to-purple-300 rounded-full shadow-sm">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-500">{cert.org}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-indigo-500 underline group-hover:text-indigo-700">
                View Certificate
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
