import { GraduationCap, Award, Calendar } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Kristu Jayanti (Deemed to be University)',
      location: 'Bengaluru',
      period: '2024 – 2026',
      percentage: '80.30%',
      status: 'In Progress',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'SDM College of Arts, Science and Commerce',
      location: 'Honavar',
      period: '2022 – 2024',
      percentage: '85.71%',
      status: 'Completed',
    },
    {
      degree: 'Pre-University (Class XII)',
      institution: 'Saraswathi PU College',
      location: 'Kumta',
      period: '2020 – 2021',
      percentage: '90.33%',
      status: 'Completed',
    },
    {
      degree: 'Secondary Education (Class X)',
      institution: 'Colaba Vithob Shanbhag Kalbagkar High School',
      location: 'Kumta',
      period: '2018 – 2019',
      percentage: '92.48%',
      status: 'Completed',
    },
  ];

  return (
    <section id="education" className="py-20 px-4 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Education</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-12"></div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-cyan-500 to-blue-600 hidden md:block"></div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="relative bg-white rounded-xl shadow-lg p-6 md:ml-20 hover:shadow-xl transform hover:-translate-x-1 transition-all duration-200"
              >
                <div className="absolute -left-12 top-8 w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full border-4 border-white shadow-lg hidden md:flex items-center justify-center">
                  <GraduationCap size={16} className="text-white" />
                </div>

                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{edu.degree}</h3>
                    <p className="text-gray-700 font-medium">{edu.institution}</p>
                    <p className="text-gray-600 text-sm">{edu.location}</p>
                  </div>
                  <div className="mt-3 md:mt-0 md:text-right">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Calendar size={16} />
                      <span className="text-sm">{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award size={16} className="text-blue-600" />
                      <span className="text-lg font-bold text-blue-600">{edu.percentage}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      edu.status === 'In Progress'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl shadow-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <Award size={28} />
            Academic Excellence
          </h3>
          <p className="text-lg leading-relaxed">
            Consistently maintained strong academic performance throughout my educational journey,
            with percentages ranging from 80% to 92%. Currently pursuing MCA with a focus on
            Software Development and Machine Learning, building upon a solid foundation in
            Computer Applications.
          </p>
        </div>
      </div>
    </section>
  );
}
