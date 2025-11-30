import React from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import ScaleIn from './animations/ScaleIn';
import board from '../Public/images/boardsi.png'
import silver from '../Public/images/silver.png'

const projects = [
  {
    title: 'Silver Genie',
    description:
      'Woman-led senior care initiative, offering advanced & holistic healthcare assistance for seniors.',
    image: silver,
    technologies: ['ReactJS', 'TypeScript', 'Material UI', 'MongoDB', 'AWS'],
    live: 'https://www.yoursilvergenie.com/',
  },
  {
    title: 'BoardSi',
    description:
      'Boardsi is a modern recruiting company revolutionizing the way companies and executives connect',
    image: board,

    technologies: ['ReactJS', 'HTML', 'JSON', 'Firebase', 'Tailwind CSS'],

    live: 'https://boardsi.com/',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <ScaleIn>
          <h2 className="text-4xl font-bold text-center mb-16">Projects</h2>
        </ScaleIn>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ScaleIn key={index} delay={index * 0.2}>
              <motion.div 
                className="bg-white rounded-lg overflow-hidden shadow-lg"
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <motion.span 
                        key={i} 
                        className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm"
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    {/* <motion.a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-600 hover:text-gray-900"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={20} className="mr-2" />
                      Code
                    </motion.a> */}
                    <motion.a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-600 hover:text-gray-900"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={20} className="mr-2" />
                      Live Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;