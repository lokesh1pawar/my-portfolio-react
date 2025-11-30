import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Sparkles, Zap } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import FadeIn from './animations/FadeIn';
import lokesh from "../public/images/lokesh.jpeg"

const Hero = () => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        {/* Gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.7, 0.5, 0.7],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mix-blend-multiply filter blur-xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 0.5, 0.7],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-40 right-40 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.7, 0.5, 0.7],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute -bottom-8 left-40 w-72 h-72 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full mix-blend-multiply filter blur-xl"
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-8">
            {/* Badge */}
            <FadeIn delay={0.2}>
              <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md">
                <Sparkles size={16} className="text-indigo-600 mr-2" />
                <span className="text-sm font-medium">Full-Stack Developer</span>
              </div>
            </FadeIn>

            {/* Main content */}
            <div className="space-y-6">
              <FadeIn delay={0.4}>
                <h1 className="text-5xl md:text-6xl font-bold">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                    Hi, I'm Lokesh Pawar
                  </span>
                  <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="block mt-2 text-3xl md:text-4xl text-gray-700"
                  >
                    Building digital experiences that matter
                  </motion.span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.6}>
                <p className="text-xl text-gray-600 max-w-2xl">
                  Transforming ideas into elegant solutions through clean code and innovative design.
                  Specialized in modern web technologies and scalable architecture.
                </p>
              </FadeIn>
            </div>

            {/* CTA Buttons */}
            <FadeIn delay={0.8}>
              <div className="flex flex-wrap gap-4">
                <motion.a
                  href="#contact"
                  onClick={(e) => handleClick(e, 'contact')}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get in touch <ArrowRight className="ml-2" size={20} />
                </motion.a>
                <motion.a
                  href="#projects"
                  onClick={(e) => handleClick(e, 'projects')}
                  className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-800 rounded-lg flex items-center gap-2 hover:bg-white transition-colors shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Projects
                   <Code size={20} />
                </motion.a>
              </div>
            </FadeIn>

            {/* Stats */}
            <FadeIn delay={1}>
              <div className="flex gap-8 pt-8">
                {[
                  // { value: '7+', label: 'Years Experience' },
                  { value: '8+', label: 'Projects Completed' },
                  { value: '15+', label: 'Happy Clients' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + (index * 0.2) }}
                  >
                    <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                      {stat.value}
                    </div>
                    <div className="text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Image section */}
          <div className="md:w-1/2">
            <FadeIn direction="left" delay={0.4}>
              <div className="relative">
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 6 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur-2xl opacity-30"
                />
                <motion.img 
                  src={lokesh}
                  alt="Developer Lokesh"
                  className="relative rounded-2xl shadow-2xl"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="absolute -bottom-6 -right-6 bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-xl flex items-center gap-2"
                >
                  <Zap className="text-yellow-500" />
                  <span className="font-medium">Available for projects</span>
                </motion.div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;