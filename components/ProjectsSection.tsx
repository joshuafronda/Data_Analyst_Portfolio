
import React from 'react';
import { PROJECTS } from '../constants';
import type { Project } from '../types';

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-background-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text">Analytics Projects</h2>
          <p className="text-gray-600 mt-2">A selection of my case studies.</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-2"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project: Project, index: number) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group transition-transform transform hover:-translate-y-2">
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 text-dark-text">{project.title}</h3>
                <p className="text-gray-600 mb-4 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="bg-primary-light text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
                <a 
                  href={project.link} 
                  className="mt-auto self-start text-primary font-semibold hover:text-yellow-500 transition-colors duration-300 group-hover:underline"
                >
                  View Case Study →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
