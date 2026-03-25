import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-black">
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
            <span className="text-gradient">About Me</span>
          </motion.h2>

          <div className="max-w-4xl mx-auto">
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-semibold">
                Hi, I'm <span className="text-gradient">Eslavath Kalyan</span>
              </h3>

              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I'm a passionate B.Tech Computer Science student with a strong foundation in
                full-stack development and artificial intelligence. My journey in tech has been
                driven by curiosity and a desire to solve complex problems through innovative solutions.
              </p>

              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                With expertise in modern web technologies and a keen interest in AI/ML, I strive
                to create applications that are not only functional but also intelligent and user-centric.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                {[
                  { title: "Problem Solving", description: "Analytical thinking and creative solutions" },
                  { title: "Adaptability", description: "Quick learner, embrace new technologies" },
                  { title: "Leadership", description: "Team collaboration and project management" },
                  { title: "Innovation", description: "Always exploring cutting-edge solutions" }
                ].map((strength, index) => (
                  <motion.div
                    key={strength.title}
                    variants={itemVariants}
                    className="card-glass"
                  >
                    <h4 className="font-semibold text-[#073881] mb-2">
                      {strength.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {strength.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
