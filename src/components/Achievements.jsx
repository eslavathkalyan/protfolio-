import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaTrophy, FaAward, FaMedal, FaStar } from 'react-icons/fa'

export const Achievements = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const achievements = [
    {
      title: "Hackathon 2nd Prize",
      organization: "College Tech Fest 2023",
      description: "Secured second place in 24-hour hackathon for developing an innovative agricultural management solution.",
      icon: FaTrophy,
      category: "competition",
      date: "March 2023",
      link: "https://www.linkedin.com/posts/eslavath-kalyan_binaryblitz-webdevelopment-fullstack-activity-7401100753928478720-kqUu?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEf8by8BSDG2qt_2iuXqv7Icr2UtNL-h-IE"
    },
    {
      title: "NPTEL Certification",
      organization: "IIT Madras",
      description: "Completed 'Programming in Java' course with elite certification (90%+ score).",
      icon: FaAward,
      category: "certification",
      date: "December 2022",
      link: "https://www.linkedin.com/posts/eslavath-kalyan_nptel-iitmadras-socialnetworks-activity-7401105116541427713-tUm3?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEf8by8BSDG2qt_2iuXqv7Icr2UtNL-h-IE"
    },
    {
      title: "Cisco Networking Academy",
      organization: "Cisco Systems",
      description: "Successfully completed CCNA certification training with hands-on networking experience.",
      icon: FaMedal,
      category: "certification",
      date: "July 2023",
      link: "https://www.linkedin.com/posts/eslavath-kalyan_cisconetworkingacademy-cybersecurity-certification-activity-7401103065854038016-ImkD?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEf8by8BSDG2qt_2iuXqv7Icr2UtNL-h-IE"
    },
    {
      title: "Google Cloud Ready",
      organization: "Google",
      description: "Achieved Google Cloud Ready certification demonstrating proficiency in cloud technologies.",
      icon: FaStar,
      category: "certification",
      date: "November 2023"
    },
    {
      title: "MERN Stack Development",
      organization: "Gokboru",
      description: "Completed intensive MERN stack training with project-based learning and assessments.",
      icon: FaAward,
      category: "training",
      date: "January 2024"
    },
    {
      title: "Data Structures Excellence",
      organization: "Online Coding Platform",
      description: "Solved 100+ problems across various data structures and algorithms with 95% accuracy.",
      icon: FaStar,
      category: "achievement",
      date: "Ongoing"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1 }
  }

  const getCategoryGradient = (category) => {
    switch (category) {
      case 'competition': return "from-yellow-400 to-orange-600"
      case 'certification': return "from-primary-400 to-indigo-600"
      case 'training': return "from-green-400 to-emerald-600"
      case 'achievement': return "from-purple-400 to-pink-600"
      default: return "from-primary-400 to-primary-600"
    }
  }

  const getCategoryBadge = (category) => {
    switch (category) {
      case 'competition': return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case 'certification': return "bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200"
      case 'training': return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case 'achievement': return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      default: return "bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200"
    }
  }

  return (
    <section id="achievements" className="py-20 px-6 bg-white dark:bg-black">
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
            <span className="text-gradient">Achievements & Certifications</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                variants={cardVariants}
                className="group"
                whileHover={{ y: -5 }}
              >
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${getCategoryGradient(achievement.category)} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />

                <motion.div
                  className={`relative glass rounded-2xl p-6 h-full hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-800 ${achievement.link ? 'hover:ring-2 hover:ring-primary-500 cursor-pointer' : ''}`}
                  whileHover={{ scale: 1.02 }}
                >
                  {achievement.link && (
                    <a href={achievement.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10 rounded-2xl" aria-label={`View ${achievement.title} details`} />
                  )}
                  {/* Icon with gradient background */}
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r ${getCategoryGradient(achievement.category)} mb-4 group-hover:scale-110 transition-transform`}>
                    <achievement.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Category badge */}
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getCategoryBadge(achievement.category)} mb-3`}>
                    {achievement.category.charAt(0).toUpperCase() + achievement.category.slice(1)}
                  </span>

                  {/* Title */}
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {achievement.title}
                  </h3>

                  {/* Organization */}
                  <p className="text-primary-600 dark:text-primary-400 font-medium text-sm mb-1">
                    {achievement.organization}
                  </p>

                  {/* Date */}
                  <p className="text-gray-500 dark:text-gray-400 text-xs mb-3">
                    {achievement.date}
                  </p>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Hover effect indicator */}
                  <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${getCategoryGradient(achievement.category)} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Stats section */}
          <motion.div
            variants={cardVariants}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { number: "100+", label: "Coding Problems" },
              { number: "5+", label: "Projects Completed" },
              { number: "5+", label: "Certifications" },
              { number: "2+", label: "Years Experience" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center p-6 rounded-2xl glass"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="text-3xl md:text-4xl font-bold text-gradient mb-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
