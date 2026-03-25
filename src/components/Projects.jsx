import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaAws, FaDatabase } from 'react-icons/fa'
import { SiSpringboot, SiRedis, SiPostgresql } from 'react-icons/si'

export const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const projects = [
    {
      title: "Farmer Management Portal",
      description: "Comprehensive agricultural management system with secure authentication and optimized performance.",
      features: [
        "JWT + Google OAuth authentication",
        "Spring Security implementation",
        "Redis caching for performance",
        "AWS cloud deployment",
        "Real-time data synchronization"
      ],
      tech: [
        { icon: FaReact, name: "React" },
        { icon: SiSpringboot, name: "Spring Boot" },
        { icon: SiRedis, name: "Redis" },
        { icon: FaAws, name: "AWS" }
      ],
      github: "https://github.com/eslavathkalyan/farmer-portal",
      live: "https://github.com/eslavathkalyan/Farmer-management-portal",
      gradient: "from-green-400 to-primary-600"
    },
    {
      title: "AI Fitness Tracker",
      description: "Intelligent fitness application with AI-powered recommendations and comprehensive health analytics.",
      features: [
        "AI-based workout recommendations",
        "Google Fit API integration",
        "JWT authentication with 2FA",
        "PostgreSQL analytics database",
        "Real-time progress tracking"
      ],
      tech: [
        { icon: FaReact, name: "React" },
        { icon: FaNodeJs, name: "Node.js" },
        { icon: SiPostgresql, name: "PostgreSQL" },
        { icon: FaDatabase, name: "MongoDB" }
      ],
      github: "https://github.com/eslavathkalyan/ai-fitness-tracker",
      live: "https://github.com/eslavathkalyan/AI-fitness-streak-tracker",
      gradient: "from-purple-400 to-pink-600"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9, rotateX: 45 },
    visible: { opacity: 1, y: 0, scale: 1, rotateX: 0 }
  }

  return (
    <section id="projects" className="py-20 px-6 bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 
            variants={cardVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            <span className="text-gradient">Featured Projects</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={cardVariants}
                className="group relative perspective-1000"
                whileHover={{ 
                  y: -10,
                  rotateY: 5,
                  rotateX: -5,
                  scale: 1.02
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
                
                <motion.div 
                  className="relative glass rounded-2xl p-8 h-full hover:shadow-2xl transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Gradient border on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                  
                  <div className="relative z-10">
                    <motion.h3 
                      className="text-2xl font-bold mb-4"
                      whileHover={{ 
                        x: 5,
                        rotateY: 10,
                        scale: 1.05
                      }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      {project.title}
                    </motion.h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-sm text-primary-600 dark:text-primary-400 mb-3">
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <motion.li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                          >
                            <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-1.5 flex-shrink-0" />
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-sm text-primary-600 dark:text-primary-400 mb-3">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {project.tech.map((tech, techIndex) => (
                          <motion.div
                            key={tech.name}
                            className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-sm perspective-1000"
                            whileHover={{ 
                              scale: 1.05, 
                              y: -2,
                              rotateY: 15,
                              rotateX: -10
                            }}
                            whileTap={{ scale: 0.95 }}
                            style={{ transformStyle: 'preserve-3d' }}
                          >
                            <tech.icon className="w-4 h-4 text-primary-500" />
                            <span>{tech.name}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white transition-all duration-300 perspective-1000"
                        whileHover={{ 
                          scale: 1.05,
                          rotateY: 20,
                          rotateX: -10
                        }}
                        whileTap={{ scale: 0.95 }}
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        <FaGithub className="w-4 h-4" />
                        <span className="text-sm font-medium">Code</span>
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 perspective-1000"
                        whileHover={{ 
                          scale: 1.05,
                          rotateY: -20,
                          rotateX: -10
                        }}
                        whileTap={{ scale: 0.95 }}
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        <FaExternalLinkAlt className="w-4 h-4" />
                        <span className="text-sm font-medium">Live Demo</span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
