import { ExternalLink, Github, Brain, FileText, Share2, Globe } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Sentiment Analyzer',
      description: 'A web application that analyzes text sentiment using NLP techniques. Features preprocessing, model training, and Flask backend for real-time predictions with SQL-based logging and responsive UI for analytics.',
      technologies: ['Python', 'Flask', 'Machine Learning', 'NLP', 'SQL'],
      icon: Brain,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Resume Analyzer',
      description: 'Web app that compares resumes with job descriptions and generates ATS scores. Implements pattern-based skill extraction and backend file processing using Flask with MongoDB integration.',
      technologies: ['Python', 'Flask', 'MongoDB', 'Pattern Matching'],
      icon: FileText,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Online Notes Sharing System',
      description: 'Secure platform for students to upload and share notes. Features optimized SQL queries for authentication and file management with a focus on data security and user experience.',
      technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS'],
      icon: Share2,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      title: 'Personal Portfolio Website',
      description: 'Fully responsive personal portfolio showcasing projects and certifications. Focused on clean UI, fast load time, and device compatibility with modern design principles.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      icon: Globe,
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Featured Projects</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-4"></div>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          A collection of academic and personal projects showcasing my skills in web development,
          machine learning, and database management.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              <div className="p-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${project.gradient} rounded-lg flex items-center justify-center mb-4`}>
                  <project.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-sm font-medium">
                    <Github size={16} />
                    Code
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 text-sm font-medium">
                    <ExternalLink size={16} />
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Interested in seeing more of my work?</p>
          <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
