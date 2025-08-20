import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-4 text-gray-800">
          Contact Me
        </h2>
        <p className="text-lg text-gray-600 mb-10 italic">
          “Drop your thoughts.”
        </p>

        <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl p-8 max-w-2xl mx-auto space-y-6">
          {/* Email */}
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-indigo-100 rounded-full">
              <Mail className="w-6 h-6 text-indigo-600" />
            </div>
            <a
              href="mailto:ilakiyasibi@gmail.com"
              className="text-lg text-gray-700 hover:text-indigo-600"
            >
              ilakiyasibi@gmail.com
            </a>
          </div>

          {/* WhatsApp */}
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-green-100 rounded-full">
              <Phone className="w-6 h-6 text-green-600" />
            </div>
            <a
              href="https://wa.me/919742121196"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg text-gray-700 hover:text-green-600"
            >
              +91 9742121196
            </a>
          </div>

          {/* LinkedIn */}
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-blue-100 rounded-full">
              <Linkedin className="w-6 h-6 text-blue-600" />
            </div>
            <a
              href="https://www.linkedin.com/in/elakkiya-r-593333242"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg text-gray-700 hover:text-blue-600"
            >
              LinkedIn Profile
            </a>
          </div>

          {/* GitHub */}
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-gray-200 rounded-full">
              <Github className="w-6 h-6 text-gray-800" />
            </div>
            <a
              href="https://github.com/Ilakiya-01"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg text-gray-700 hover:text-gray-900"
            >
              GitHub Profile
            </a>
          </div>

          {/* Location */}
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-pink-100 rounded-full">
              <MapPin className="w-6 h-6 text-pink-600" />
            </div>
            <p className="text-lg text-gray-700">Dharmapuri, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}
