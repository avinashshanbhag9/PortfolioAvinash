import { Github, Linkedin, Mail, MapPin, Phone, Download, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-4xl w-full text-center">
        <div className="mb-8 animate-fadeIn">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white text-5xl font-bold shadow-xl">
            AS
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
            Avinash Uday Shanbhag
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-6">
            Software Developer & Machine Learning Enthusiast
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            MCA postgraduate student passionate about building innovative web applications and
            data-driven solutions using modern technologies.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a
            href="tel:+919019767306"
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 text-gray-700 hover:text-blue-600"
          >
            <Phone size={18} />
            <span>+91 9019767306</span>
          </a>
          <a
            href="mailto:avinashshanbhag77@gmail.com"
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 text-gray-700 hover:text-blue-600"
          >
            <Mail size={18} />
            <span>Email</span>
          </a>
          <a
            href="https://www.linkedin.com/in/avinashuday/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 text-gray-700 hover:text-blue-600"
          >
            <Linkedin size={18} />
            <span>LinkedIn</span>
          </a>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md text-gray-700">
            <MapPin size={18} />
            <span>Bengaluru, Karnataka</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={scrollToContact}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Get In Touch
          </button>
          <button className="px-8 py-3 bg-white text-gray-700 font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2">
            <Download size={18} />
            Download Resume
          </button>
        </div>

        <div className="mt-12 animate-bounce">
          <ChevronDown size={32} className="mx-auto text-gray-400" />
        </div>
      </div>
    </section>
  );
}
