import React from 'react'

export const SimpleExperience = () => {
  const experiences = [
    {
      title: "MERN Stack Training",
      organization: "Coding Ninjas",
      period: "2023 - 2024",
      type: "training",
      description: "Comprehensive training in MongoDB, Express.js, React, and Node.js with hands-on project development.",
      achievements: [
        "Built 5+ full-stack applications",
        "Mastered RESTful API design",
        "Implemented authentication & authorization",
        "Deployed applications on cloud platforms"
      ]
    },
    {
      title: "Full Stack Web Development",
      organization: "Self-Learning & Projects",
      period: "2022 - Present",
      type: "experience",
      description: "Continuous learning and practical application of modern web technologies through personal and academic projects.",
      achievements: [
        "Developed responsive web applications",
        "Integrated third-party APIs",
        "Implemented CI/CD pipelines",
        "Optimized application performance"
      ]
    },
    {
      title: "Computer Science Fundamentals",
      organization: "B.Tech Program",
      period: "2021 - 2025",
      type: "education",
      description: "Strong foundation in computer science principles, algorithms, data structures, and software engineering.",
      achievements: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Software Engineering Principles"
      ]
    }
  ]

  const getGradient = (type) => {
    switch(type) {
      case 'training': return "from-primary-400 to-cyan-600"
      case 'experience': return "from-green-400 to-emerald-600"
      case 'education': return "from-purple-400 to-pink-600"
      default: return "from-primary-400 to-primary-600"
    }
  }

  return (
    <section id="experience" className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="text-gradient">Experience & Training</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-400 to-primary-600 rounded-full" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.title}
                className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white dark:bg-black border-4 border-primary-500 rounded-full z-10">
                  <div className={`absolute inset-1 bg-gradient-to-r ${getGradient(exp.type)} rounded-full animate-pulse`} />
                </div>

                {/* Content card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-white dark:bg-black rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-xl transition-shadow">
                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r ${getGradient(exp.type)} mb-4 ${index % 2 === 0 ? 'ml-auto' : ''}`}>
                      <span className="text-white font-bold">📚</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2">
                      {exp.title}
                    </h3>

                    {/* Organization */}
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
                      {exp.organization}
                    </p>

                    {/* Period */}
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      {exp.period}
                    </p>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li
                          key={achievement}
                          className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300"
                        >
                          <span className={`w-1.5 h-1.5 bg-gradient-to-r ${getGradient(exp.type)} rounded-full mt-1.5 flex-shrink-0`} />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
