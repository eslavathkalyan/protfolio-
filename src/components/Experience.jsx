import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGraduationCap, FaCode, FaCertificate } from 'react-icons/fa'

export const Experience = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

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
      title: "NPTEL Certification - Social Networks",
      organization: "IIT Madras",
      period: "2024",
      type: "training",
      description: "Completed certification course on Social Networks from IIT Madras via NPTEL platform.",
      achievements: [
        "Understanding of social network analysis",
        "Graph theory applications",
        "Network topology and structures",
        "Real-world social network implementations"
      ],
      link: "https://www.linkedin.com/posts/eslavath-kalyan_nptel-iitmadras-socialnetworks-activity-7401105116541427713-tUm3?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEf8by8BSDG2qt_2iuXqv7Icr2UtNL-h-IE"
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  }

  const getIcon = (type) => {
    switch(type) {
      case 'training': return FaGraduationCap
      case 'experience': return FaCode
      case 'education': return FaCertificate
      default: return FaCode
    }
  }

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
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            <span className="text-gradient">Experience & Training</span>
          </motion.h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-400 to-primary-600 rounded-full" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  variants={itemVariants}
                  className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white dark:bg-black border-4 border-primary-500 rounded-full z-10">
                    <div className={`absolute inset-1 bg-gradient-to-r ${getGradient(exp.type)} rounded-full animate-pulse`} />
                  </div>

                  {/* Content card */}
                  <motion.div
                    className={`w-full md:w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="card-glass p-6 group relative">
                      {/* Make entire card clickable if link exists */}
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 z-10"
                          aria-label="View NPTEL Certificate"
                        />
                      )}
                      
                      {/* Icon */}
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r ${getGradient(exp.type)} mb-4 ${index % 2 === 0 ? 'ml-auto' : ''} ${exp.link ? 'pointer-events-none' : ''}`}>
                        <exp.icon className="w-6 h-6 text-white" />
                      </div>

                      {/* Title */}
                      <h3 className={`text-xl font-bold mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors ${exp.link ? 'pointer-events-none' : ''}`}>
                        {exp.title}
                      </h3>

                      {/* Organization */}
                      <p className={`text-primary-600 dark:text-primary-400 font-medium mb-1 ${exp.link ? 'pointer-events-none' : ''}`}>
                        {exp.organization}
                      </p>

                      {/* Period */}
                      <p className={`text-sm text-gray-500 dark:text-gray-400 mb-4 ${exp.link ? 'pointer-events-none' : ''}`}>
                        {exp.period}
                      </p>

                      {/* Description */}
                      <p className={`text-gray-600 dark:text-gray-300 mb-4 leading-relaxed ${exp.link ? 'pointer-events-none' : ''}`}>
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <ul className={`space-y-2 ${exp.link ? 'pointer-events-none' : ''}`}>
                        {exp.achievements.map((achievement, achIndex) => (
                          <motion.li
                            key={achievement}
                            className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 + achIndex * 0.05 }}
                          >
                            <span className={`w-1.5 h-1.5 bg-gradient-to-r ${getGradient(exp.type)} rounded-full mt-1.5 flex-shrink-0`} />
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>

                      {/* Visual indicator for clickable cards */}
                      {exp.link && (
                        <div className={`absolute top-4 right-4 ${index % 2 === 0 ? 'left-4 right-auto' : ''}`}>
                          <div className="w-8 h-8 bg-white/20 dark:bg-black/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
