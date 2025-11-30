import React from 'react';
import FadeIn from './animations/FadeIn';
import TimelineItem from './timeline/TimelineItem';

const experiences = [
  {
    title: 'Frontend Engineer (ReactJS)',
    company: 'Sjutton Tech',
    period: '2024 - Present',
    description:
      'Led development of enterprise applications using React, TypeScript, Material-UI and AWS.',
  },
  {
    title: 'Software Developer',
    company: 'Plumtree Web Solutions',
    period: '2022 - 2024',
    description:
      'Developed and maintained multiple client projects using modern web technologies.',
  },
  {
    title: 'Jr Software Developer',
    company: 'CodingKart It Solutions',
    period: '2020 - 2022',
    description:
      'Created responsive web applications with focus on user experience.',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <FadeIn>
          <h2 className="text-4xl font-bold text-center mb-16">Experience</h2>
        </FadeIn>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={index} className="relative mb-12">
              {/* Vertical line */}
              {index < experiences.length && (
                <div className="absolute left-1/2 top-0 bottom-0 transform -translate-x-1/2 w-1 "></div>
              )}

              {/* Timeline Item */}
              <TimelineItem
                experience={exp}
                index={index}
                isLast={index === experiences.length - 1}
              />

              {/* Horizontal line between items */}
              {/* {index < experiences.length - 1 && (
                <div className="w-full border-t border-gray-200 mt-4"></div>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
