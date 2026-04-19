import React from 'react';

const skills = [
  { name: 'React', level: 30, color: 'bg-blue-500' },
  { name: 'TypeScript', level: 60, color: 'bg-blue-600' },
  { name: 'JavaScript', level: 60, color: 'bg-yellow-500' },
  { name: 'Tailwind CSS', level: 40, color: 'bg-teal-500' },
  { name: 'Node.js', level: 15, color: 'bg-green-500' },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 transition-colors duration-300">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Навыки
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {skills.map((skill) => (
            <div key={skill.name} className="animate-slide-up">
              <div className="flex justify-between mb-2">
                <span className="text-gray-700 dark:text-gray-300 font-medium">{skill.name}</span>
                <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className={`${skill.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;