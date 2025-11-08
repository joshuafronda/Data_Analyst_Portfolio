import React from 'react';
import { QUICK_FACTS, YOUR_NAME } from '../constants';
import type { QuickFact } from '../types';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-background-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-text">About Me</h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-2"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 items-center">
            <div className="md:col-span-1 flex justify-center">
                <div className="relative">
                    <img src="https://picsum.photos/seed/profile/300/300" alt={YOUR_NAME} className="rounded-full w-48 h-48 md:w-64 md:h-64 object-cover shadow-lg border-4 border-primary-light" />
                    <div className="absolute inset-0 rounded-full border-4 border-primary animate-pulse-slow"></div>
                </div>
            </div>
            <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-sm border-l-4 border-primary">
                <h3 className="text-2xl font-semibold mb-4 text-dark-text">A Passion for Uncovering Stories in Data</h3>
                <p className="text-gray-600 mb-4">
                    With over 5 years in the data analytics field, I specialize in transforming complex datasets into clear, actionable insights. My expertise lies in data mining, predictive analytics, and business intelligence, where I leverage tools like SQL, Python, and Power BI to drive strategic decisions.
                </p>
                <p className="text-gray-600">
                    I thrive on the challenge of solving business problems through data and am dedicated to creating compelling visualizations and reports that empower stakeholders and foster a data-driven culture.
                </p>
            </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {QUICK_FACTS.map((fact: QuickFact, index: number) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md border-t-4 border-primary text-center transition-transform transform hover:-translate-y-2">
              <fact.icon className="h-10 w-10 mx-auto text-primary mb-4" />
              <p className="text-lg font-semibold text-dark-text">{fact.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;