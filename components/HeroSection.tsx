import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { YOUR_NAME } from '../constants';
import { useOnScreen } from '../hooks/useOnScreen';

const chartData = [
  { name: 'SQL', value: 90 },
  { name: 'Python', value: 85 },
  { name: 'Power BI', value: 95 },
  { name: 'Tableau', value: 80 },
  { name: 'R', value: 70 },
];

const HeroSection: React.FC = () => {
  // FIX: Specify the element type for the useOnScreen hook to fix the type error on the ref prop.
  const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.2 });
  const [animationTriggered, setAnimationTriggered] = useState(false);

  useEffect(() => {
    if (isVisible && !animationTriggered) {
      setAnimationTriggered(true);
    }
  }, [isVisible, animationTriggered]);
  
  return (
    <section 
        id="home" 
        className="min-h-screen flex items-center bg-white relative overflow-hidden pt-16 md:pt-0"
        style={{
            backgroundImage: `
                radial-gradient(circle at 1px 1px, #E5E7EB 1px, transparent 0),
                radial-gradient(circle at 10px 10px, #E5E7EB 1px, transparent 0)
            `,
            backgroundSize: '20px 20px',
        }}
    >
      <div className="absolute inset-0 bg-white/90"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-dark-text mb-4 leading-tight">
              Hi, I’m <span className="text-primary">{YOUR_NAME}</span>
            </h1>
            <p className="text-xl md:text-2xl font-semibold text-gray-700 mb-2">Data Analyst & Business Insights Specialist.</p>
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0">
              Turning raw data into actionable insights and smarter decisions.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="#projects"
                className="bg-primary text-dark-text font-bold py-3 px-6 sm:px-8 rounded-full shadow-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 text-center"
              >
                View My Work
              </a>
              <a
                href="/resume.pdf"
                download
                className="bg-transparent border-2 border-gray-400 text-gray-700 font-bold py-3 px-6 sm:px-8 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 text-center"
              >
                Download Resume
              </a>
            </div>
          </div>
          <div ref={ref} className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip cursor={{fill: 'rgba(255, 251, 204, 0.5)'}} contentStyle={{backgroundColor: '#fff', border: '1px solid #ddd'}}/>
                <Bar dataKey="value" animationDuration={animationTriggered ? 2000 : 0} animationBegin={0}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#FFD700' : '#FFED9F'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;