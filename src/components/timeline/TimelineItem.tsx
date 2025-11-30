import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from '../animations/FadeIn';

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
}

interface TimelineItemProps {
  experience: Experience;
  index: number;
  isLast: boolean;
}

const TimelineItem = ({ experience, index, isLast }: TimelineItemProps) => {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`flex flex-col md:flex-row ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } items-center mb-8`}
    >
      {/* Content */}
      <div
        className={`w-full md:w-5/12 ${
          isEven ? 'md:pr-16 text-right' : 'md:pl-16'
        }`}
      >
        <FadeIn direction={isEven ? 'right' : 'left'} delay={index * 0.2}>
          <motion.div
            className="bg-white rounded-lg p-6 shadow-lg"
            whileHover={{ y: -5 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div
              className={`flex items-center ${
                isEven ? 'justify-end' : 'justify-start'
              } mb-2`}
            >
              <h3 className="text-xl font-bold text-gray-900">
                {experience.title}
              </h3>
            </div>
            <p
              className={`text-lg font-medium text-indigo-600 mb-2 ${
                isEven ? 'text-right' : 'text-left'
              }`}
            >
              {experience.company}
            </p>
            <div
              className={`flex items-center ${
                isEven ? 'justify-end' : 'justify-start'
              } text-gray-600 mb-2`}
            >
              <Calendar size={16} className="mr-2" />
              <span>{experience.period}</span>
            </div>
            <p
              className={`text-gray-600 ${isEven ? 'text-right' : 'text-left'}`}
            >
              {experience.description}
            </p>
          </motion.div>
        </FadeIn>
      </div>

      {/* Timeline node */}
      <div className="w-full md:w-2/12 flex justify-center mt-6 md:mt-0">
        <div className="relative">
          <motion.div
            className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center z-10 relative"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, delay: index * 0.2 }}
          >
            <Briefcase size={16} className="text-white" />
          </motion.div>
          {!isLast && (
            <motion.div
              className="absolute top-8 left-1/2 transform -translate-x-1/2 w-0.5 bg-gray-200"
              initial={{ height: 0 }}
              animate={{ height: '14rem' }}
              transition={{ duration: 0.5, delay: 0.5 }}
            />
          )}
        </div>
      </div>

      {/* Empty space for alignment */}
      <div className="w-full md:w-5/12" />
    </div>
  );
};

export default TimelineItem;
