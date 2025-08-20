export default function Projects() {
  const projects = [
    {
      title: "Human Productivity Estimator",
      desc: "Built and deployed a production-ready Flask API on Railway, integrated with a Netlify frontend for real-time predictions. Tested using Postman for API reliability.",
      github: "https://github.com/Ilakiya-01/Human_Productivity_Estimator",
      demo: "https://estimatorlaunch.netlify.app/",
    },
    {
      title: "Outstore – PHP E-Commerce Project",
      desc: "Developed a mini e-commerce website using PHP, HTML, CSS, and JS with user authentication, session-based cart management, and order placement without a database.",
      github: "https://github.com/Ilakiya-01/outstore",
      demo: "https://elakkiyaoutstore.infinityfree.me/?i=1",
    },
    {
      title: "Kalam Institutes – Static Homepage Website",
      desc: "Designed a responsive homepage using HTML, CSS, and Bootstrap with smooth navigation and mobile-friendly layout.",
    },
    {
      title: "GPA Calculator",
      desc: "Created a GPA calculator using SQL, HTML, PHP, and CSS for semester GPA tracking with a user-friendly interface.",
    },
    {
      title: "Customer Churn Prediction",
      desc: "Developed a predictive model to identify at-risk customers using Logistic Regression, Random Forest, SVM, and XGBoost. Applied SMOTE to resolve class imbalance and improve recall.",
      github: "https://github.com/Ilakiya-01/Churn_Prediction",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="p-[2px] rounded-2xl bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 hover:from-blue-400 hover:via-purple-400 hover:to-pink-400 transition"
            >
              <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
                <h3 className="text-xl font-bold mb-2 text-gray-800">
                  {p.title}
                </h3>
                <p className="text-gray-600 mb-3">{p.desc}</p>
                <div className="flex space-x-4">
                  {p.github && (
                    <a
                      href={p.github}
                      className="text-blue-600 hover:underline font-medium"
                      target="_blank"
                    >
                      GitHub
                    </a>
                  )}
                  {p.demo && (
                    <a
                      href={p.demo}
                      className="text-green-600 hover:underline font-medium"
                      target="_blank"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
