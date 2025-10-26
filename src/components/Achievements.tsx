import { Trophy, Code, Globe, Heart, TreePine, Droplet, Medal } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: '1st Place - Hackathon',
      description: 'Undergraduate Program',
      year: '2023',
      icon: Trophy,
      gradient: 'from-yellow-400 to-orange-500',
    },
    {
      title: '3rd Place - Web Development',
      description: 'College Tech Fest',
      year: '2025',
      icon: Code,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: '1st Place - Volleyball',
      description: 'Taluk Level',
      year: '2018',
      icon: Medal,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      title: '2nd Place - Discus Throw',
      description: 'District Level',
      year: '2021',
      icon: Medal,
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  const socialInitiatives = [
    {
      title: 'COVID-19 Food Drives',
      description: 'Volunteered in organizing and distributing food to those in need during the pandemic',
      icon: Heart,
    },
    {
      title: 'Blood Donation Camps',
      description: 'Active participant in blood donation drives to support community health',
      icon: Droplet,
    },
    {
      title: 'Tree Plantation',
      description: 'Contributed to environmental conservation through tree plantation activities',
      icon: TreePine,
    },
  ];

  return (
    <section id="achievements" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Achievements & Activities</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-12"></div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <Trophy className="text-yellow-500" size={28} />
            Competitions & Awards
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${achievement.gradient} rounded-full flex items-center justify-center mb-4 shadow-lg`}>
                  <achievement.icon size={32} className="text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-800 mb-2">{achievement.title}</h4>
                <p className="text-gray-600 mb-2">{achievement.description}</p>
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                  {achievement.year}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <Heart className="text-red-500" size={28} />
            Social Initiatives
          </h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Beyond technical skills, I believe in giving back to the community and contributing to social causes
            that make a positive impact on society and the environment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {socialInitiatives.map((initiative, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 hover:shadow-md transition-shadow duration-200"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
                  <initiative.icon size={24} className="text-white" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">{initiative.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{initiative.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Additional Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-4 border-blue-600 pl-4">
              <h4 className="font-semibold text-gray-800 mb-2">Career Flexibility</h4>
              <p className="text-gray-600">
                Open to relocation and willing to work in Pan-India opportunities. Ready to contribute
                to dynamic teams and challenging projects across different locations.
              </p>
            </div>
            <div className="border-l-4 border-cyan-600 pl-4">
              <h4 className="font-semibold text-gray-800 mb-2">Sports & Activities</h4>
              <p className="text-gray-600">
                Active participation in sports including volleyball and athletics. Believe in maintaining
                a balanced lifestyle with physical fitness and team collaboration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
