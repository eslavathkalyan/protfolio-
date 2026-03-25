import React from 'react'
import { motion } from 'framer-motion'

export const SimpleHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-purple-50 dark:from-primary-900 dark:via-black dark:to-gray-900 overflow-hidden">
      {/* 3D Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating 3D Cubes */}
        <div className="absolute top-20 left-20 w-20 h-20 animate-spin-slow-3d">
          <div className="w-full h-full bg-gradient-to-r from-primary-400 to-purple-400 dark:from-primary-500 dark:to-purple-500 opacity-30 dark:opacity-20 transform rotate-45"></div>
        </div>
        <div className="absolute top-40 right-32 w-16 h-16 animate-spin-slow-3d-reverse">
          <div className="w-full h-full bg-gradient-to-r from-green-400 to-teal-400 dark:from-green-500 dark:to-teal-500 opacity-30 dark:opacity-20 transform rotate-12"></div>
        </div>
        <div className="absolute bottom-32 left-40 w-24 h-24 animate-spin-slow-3d">
          <div className="w-full h-full bg-gradient-to-r from-orange-400 to-red-400 dark:from-orange-500 dark:to-red-500 opacity-30 dark:opacity-20 transform rotate-45"></div>
        </div>
        
        {/* 3D Rotating Spheres */}
        <div className="absolute top-1/3 right-20 w-32 h-32 animate-float-3d">
          <div className="w-full h-full bg-gradient-to-r from-cyan-300 to-primary-400 dark:from-cyan-400 dark:to-primary-500 rounded-full opacity-40 dark:opacity-30 blur-xl"></div>
        </div>
        <div className="absolute bottom-1/4 left-1/4 w-28 h-28 animate-float-3d-delayed">
          <div className="w-full h-full bg-gradient-to-r from-purple-300 to-pink-400 dark:from-purple-400 dark:to-pink-500 rounded-full opacity-40 dark:opacity-30 blur-xl"></div>
        </div>
        
        {/* 3D Card Elements */}
        <div className="absolute top-1/2 left-1/3 w-40 h-40 animate-rotate-3d">
          <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-500 dark:from-indigo-500 dark:to-purple-600 opacity-30 dark:opacity-20 rounded-lg transform perspective-1000"></div>
        </div>
        <div className="absolute bottom-1/3 right-1/3 w-36 h-36 animate-rotate-3d-reverse">
          <div className="w-full h-full bg-gradient-to-br from-green-400 to-teal-500 dark:from-green-500 dark:to-teal-600 opacity-30 dark:opacity-20 rounded-lg transform perspective-1000"></div>
        </div>
      </div>

      <div className="text-center text-gray-900 dark:text-white px-6 max-w-4xl mx-auto relative z-10">
        {/* Professional Photo */}
        <div className="mb-8 animate-fade-in-3d">
          <motion.div 
            className="relative inline-block perspective-1000"
            whileHover={{ 
              scale: 1.05,
              rotateY: 10,
              rotateX: -5
            }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Photo Frame with 3D Effect */}
            <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto">
              {/* Gradient Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-blue to-primary-purple rounded-full animate-pulse"></div>
              {/* Inner Border */}
              <div className="absolute inset-1 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"></div>
              {/* Photo Container */}
              <div className="absolute inset-2 bg-white rounded-full overflow-hidden">
                <img 
                  src="/professional-photo.png" 
                  alt="Eslavath Kalyan - Professional Photo"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* 3D Glow Effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-primary-blue to-primary-purple rounded-full opacity-30 blur-xl -z-10"></div>
            </div>
          </motion.div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-3d">
          <span className="block transform hover:scale-110 transition-transform duration-300 inline-block hover:text-primary-300 text-primary">Eslavath</span>
          <span className="text-accent-blue block transform hover:scale-110 transition-transform duration-300 inline-block hover:rotate-3">Kalyan</span>
        </h1>
        
        <div className="text-2xl md:text-3xl mb-8 animate-slide-up-3d">
          <span className="inline-block transform hover:translate-y-2 transition-transform duration-300 text-secondary">Full Stack Developer</span>
          <span className="mx-2 text-accent-purple">|</span>
          <span className="inline-block transform hover:translate-y-2 transition-transform duration-300 text-secondary">AI Enthusiast</span>
          <span className="mx-2 text-accent-purple">|</span>
          <span className="inline-block transform hover:translate-y-2 transition-transform duration-300 text-secondary">Problem Solver</span>
        </div>

        <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto opacity-90 animate-fade-in-3d-delayed text-secondary">
          B.Tech Computer Science student passionate about building innovative solutions 
          with cutting-edge technologies.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <a
            href="#projects"
            className="btn-modern px-8 py-3 bg-primary-blue text-white font-semibold hover:bg-accent-blue transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-primary-500/50 transform hover:rotate-3d"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="btn-modern px-8 py-3 border-2 border-accent-purple text-accent-purple font-semibold hover:bg-accent-purple hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50 transform hover:rotate-3d"
          >
            Contact Me
          </a>
          <a
            href="/Eslavath_Kalyan_Resume.pdf"
            download="Eslavath_Kalyan_Resume.pdf"
            className="btn-modern px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-500/25 transform hover:rotate-3d"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  )
}
