import { Code2, Database, Brain, Globe } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Proficient in Java EE, Python Flask, PHP with modern web technologies',
    },
    {
      icon: Brain,
      title: 'Machine Learning',
      description: 'Experience in NLP, sentiment analysis, and data-driven applications',
    },
    {
      icon: Database,
      title: 'Database Management',
      description: 'Strong command of MySQL, MongoDB, and SQL optimization',
    },
    {
      icon: Globe,
      title: 'Modern Web Tech',
      description: 'Building responsive, user-friendly applications with latest frameworks',
    },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">About Me</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-12"></div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            I'm a motivated and detail-oriented MCA postgraduate student specializing in Software Development
            and Machine Learning. My passion lies in developing innovative web-based and data-driven
            applications that solve real-world problems.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            With proficiency in Python (Flask), Java, PHP, and SQL, I have built and deployed multiple
            applications ranging from sentiment analyzers to resume evaluation systems. I'm skilled in
            building, training, and deploying machine learning models for text and data analysis.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            I have a strong understanding of the software development life cycle, database management, and
            modern development practices. I'm eager to contribute to innovative software solutions and learn
            from real-world industry challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
                <item.icon size={28} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-8 md:p-12 text-white">
          <h3 className="text-2xl font-bold mb-4">Languages & Soft Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-3">Languages I Speak</h4>
              <div className="flex flex-wrap gap-2">
                {['English', 'Hindi', 'Kannada', 'Konkani'].map((lang) => (
                  <span key={lang} className="px-4 py-2 bg-white/20 rounded-lg text-sm backdrop-blur-sm">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3">Core Strengths</h4>
              <div className="flex flex-wrap gap-2">
                {['Team Collaboration', 'Problem Solving', 'Adaptability', 'Communication', 'Leadership', 'Attention to Detail'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-white/20 rounded-lg text-sm backdrop-blur-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
