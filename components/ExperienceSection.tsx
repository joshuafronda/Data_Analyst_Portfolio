
import React from 'react';
import { EXPERIENCE } from '../constants';
import type { ExperienceItem } from '../types';

const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-background-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text">Professional Experience</h2>
          <p className="text-gray-600 mt-2">My career journey in data.</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-2"></div>
        </div>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-300 hidden md:block"></div>
          
          {EXPERIENCE.map((item: ExperienceItem, index: number) => (
            <div key={index} className="mb-12 md:mb-16 flex justify-center">
              <div className="md:w-1/2 relative">
                {/* Timeline item container */}
                <div className={`
                  w-full md:max-w-md 
                  ${index % 2 === 0 ? 'md:ml-auto md:pr-8' : 'md:mr-auto md:pl-8'}
                  md:text-left
                `}>
                  {/* Dot on the line */}
                  <div className={`
                    absolute top-1 hidden md:block
                    ${index % 2 === 0 ? 'right-0 -mr-3.5' : 'left-0 -ml-3.5'}
                    w-7 h-7 bg-white border-4 border-primary rounded-full z-10
                  `}></div>

                  <div className="bg-white p-6 rounded-lg shadow-lg">
                    <div className="flex items-start md:items-center flex-col md:flex-row mb-2">
                        <item.logo className="h-8 w-8 text-primary mr-3 mb-2 md:mb-0" />
                        <h3 className="text-xl font-bold text-dark-text">{item.role}</h3>
                    </div>
                    <p className="text-primary font-semibold mb-1">{item.company}</p>
                    <p className="text-sm text-gray-500 mb-3">{item.date}</p>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      {item.description.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
