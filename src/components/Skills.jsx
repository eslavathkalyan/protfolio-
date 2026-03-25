import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

export const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })
  const [hoveredSkill, setHoveredSkill] = useState(null)

  const skillsData = {
    "Languages": [
      { name: "C", level: 90 },
      { name: "C++", level: 85 },
      { name: "Java", level: 80 },
      { name: "Python", level: 85 },
      { name: "JavaScript", level: 90 }
    ],
    "Frameworks": [
      { name: "React", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "Spring Boot", level: 75 },
      { name: "Bootstrap", level: 85 }
    ],
    "Databases": [
      { name: "MySQL", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "PostgreSQL", level: 70 }
    ],
    "Tools": [
      { name: "Docker", level: 70 },
      { name: "AWS", level: 65 },
      { name: "Git", level: 85 },
      { name: "Kafka", level: 60 },
      { name: "Redis", level: 70 }
    ]
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const categoryVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  }

  const getSkillColor = (level) => {
    if (level >= 80) return "from-primary-400 to-primary-600"
    if (level >= 70) return "from-primary-500 to-primary-700"
    return "from-primary-600 to-primary-800"
  }

  return (
    <section id="skills" className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 
            variants={categoryVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            <span className="text-gradient">Technical Skills</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skillsData).map(([category, skills], categoryIndex) => (
              <motion.div
                key={category}
                variants={categoryVariants}
                className="space-y-4"
              >
                <motion.h3 
                  className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-6"
                  whileHover={{ scale: 1.05 }}
                >
                  {category}
                </motion.h3>
                <div className="space-y-4">
                  {skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      className="card-glass p-4 cursor-pointer"
                      variants={categoryVariants}
                      onHoverStart={() => setHoveredSkill(`${category}-${skill.name}`)}
                      onHoverEnd={() => setHoveredSkill(null)}
                      whileHover={{ scale: 1.02, y: -2 }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-sm">{skill.name}</span>
                        <motion.span 
                          className="text-xs text-primary-600 dark:text-primary-400"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: hoveredSkill === `${category}-${skill.name}` ? 1 : 0 }}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${getSkillColor(skill.level)} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: inView ? `${skill.level}%` : 0 }}
                          transition={{ 
                            duration: 1, 
                            delay: categoryIndex * 0.1 + skillIndex * 0.05,
                            ease: "easeOut"
                          }}
                          whileHover={{ 
                            boxShadow: hoveredSkill === `${category}-${skill.name}` 
                              ? "0 0 10px rgba(0, 212, 255, 0.5)" 
                              : "none"
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
