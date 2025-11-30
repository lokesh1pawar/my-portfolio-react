import React from 'react';
import FadeIn from './animations/FadeIn';
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiGit,
  SiBootstrap,
  SiDocker,
  SiPhp,
  SiFigma,
  SiFirebase,
  SiNginx,
} from 'react-icons/si';

const skills = [
  { name: 'HTML', icon: <SiHtml5 className="text-red-600" /> },
  { name: 'CSS', icon: <SiCss3 className="text-blue-600" /> },
  { name: 'Javascript', icon: <SiJavascript className="text-yellow-500" /> },
  { name: 'Typescript', icon: <SiTypescript className="text-blue-500" /> },
  { name: 'React', icon: <SiReact className="text-cyan-500" /> },
  { name: 'Next JS', icon: <SiNextdotjs className="text-gray-800" /> },
  { name: 'Tailwind', icon: <SiTailwindcss className="text-teal-400" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-green-600" /> },
  { name: 'MySQL', icon: <SiMysql className="text-orange-500" /> },
  { name: 'Git', icon: <SiGit className="text-orange-600" /> },
  { name: 'Bootstrap', icon: <SiBootstrap className="text-purple-600" /> },
  { name: 'Docker', icon: <SiDocker className="text-blue-400" /> },
  { name: 'PHP', icon: <SiPhp className="text-indigo-500" /> },
  { name: 'Figma', icon: <SiFigma className="text-pink-500" /> },
  { name: 'Firebase', icon: <SiFirebase className="text-yellow-400" /> },
  { name: 'Nginx', icon: <SiNginx className="text-green-500" /> },
];

const Skills: React.FC = () => {
  return (
    <>
      <hr />
      <section id="skills" className="py-16 bg-gray-50 ">
        <div className="relative overflow-hidden bg-white py-10">
          <FadeIn>
            <h2 className="text-4xl font-bold text-center mb-16">Skills</h2>
          </FadeIn>
          <div className="animate-marquee whitespace-nowrap flex items-center">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center mx-8 space-y-2 text-center"
              >
                <div className="text-4xl">{skill.icon}</div>
                <p className="text-lg font-medium text-gray-700">
                  {skill.name}
                </p>
              </div>
            ))}
            {skills.map((skill, index) => (
              <div
                key={`repeat-${index}`}
                className="flex flex-col items-center justify-center mx-8 space-y-2 text-center"
              >
                <div className="text-4xl">{skill.icon}</div>
                <p className="text-lg font-medium text-gray-700">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>

          <style>{`
        .animate-marquee {
          display: flex;
          animation: marquee 16s linear infinite;
        }

        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
        </div>
        <hr />
      </section>
    </>
  );
};

export default Skills;
