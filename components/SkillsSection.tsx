
import React from 'react';
import { SKILLS } from '../constants';
import type { Skill, SkillCategory } from '../types';

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text">Skills & Tools</h2>
          <p className="text-gray-600 mt-2">My technical and business toolkit.</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-2"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {SKILLS.map((category: SkillCategory) => (
            <div key={category.title} className="bg-background-gray p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-semibold mb-6 text-dark-text text-center">{category.title}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {category.skills.map((skill: Skill) => (
                  <div 
                    key={skill.name} 
                    className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-lg hover:bg-primary-hover transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="p-3 bg-primary-light rounded-full mb-3">
                      <skill.icon className="h-8 w-8 text-primary" />
                    </div>
                    <span className="font-medium text-dark-text text-center">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
