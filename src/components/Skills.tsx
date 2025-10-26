import { Code, Database, Globe, Wrench, Brain, Shield } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: 'Programming Languages',
      skills: ['Java EE', 'Python (Flask)', 'C', 'C++', 'PHP'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Globe,
      title: 'Web Technologies',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'REST APIs'],
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['MySQL', 'MongoDB', 'SQL (HackerRank Certified)'],
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Wrench,
      title: 'Tools & Platforms',
      skills: ['Linux', 'Windows', 'Git', 'AWS (Basics)', 'Canva', 'Adobe Suite'],
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Brain,
      title: 'Concepts & Frameworks',
      skills: ['OOP', 'Data Structures', 'Machine Learning', 'NLP', 'Software Life Cycle'],
      color: 'from-purple-500 to-purple-600',
    },
  ];

  const certifications = [
    { title: 'SQL (Intermediate)', issuer: 'HackerRank', date: 'July 2025' },
    { title: 'Introduction to Artificial Intelligence', issuer: 'Infosys Springboard', date: 'May 2025' },
    { title: 'Java Programming Fundamentals', issuer: 'Infosys Springboard', date: 'Dec 2024' },
    { title: 'Introduction to HTML', issuer: 'Infosys Springboard', date: 'Apr 2025' },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Skills & Expertise</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-12"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mb-4`}>
                <category.icon size={28} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
              <Shield size={24} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800">Certifications</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="border-l-4 border-blue-600 bg-gradient-to-r from-blue-50 to-transparent p-4 rounded-r-lg hover:from-blue-100 transition-colors duration-200"
              >
                <h4 className="font-semibold text-gray-800 mb-1">{cert.title}</h4>
                <p className="text-sm text-gray-600">{cert.issuer}</p>
                <p className="text-xs text-gray-500 mt-1">{cert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
