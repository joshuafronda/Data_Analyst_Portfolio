
import React, { useState, useEffect } from 'react';
import { useOnScreen } from '../hooks/useOnScreen';
import { STATS } from '../constants';
import type { Stat } from '../types';

const AnimatedCounter: React.FC<{ value: number, suffix?: string }> = ({ value, suffix }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const duration = 2000; // 2 seconds
        const stepTime = Math.abs(Math.floor(duration / value));
        
        if (value > 0) {
            const timer = setInterval(() => {
                setCount(prevCount => {
                    if (prevCount < value) {
                        return prevCount + 1;
                    }
                    clearInterval(timer);
                    return value;
                });
            }, stepTime);
            return () => clearInterval(timer);
        }
    }, [value]);

    return <span className="text-4xl font-bold text-primary">{count}{suffix}</span>;
};


const DataVizSection: React.FC = () => {
  // FIX: Specify the element type for the useOnScreen hook to fix the type error on the ref prop.
  const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.3 });
  
  return (
    <section id="dataviz" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text">Key Metrics & Insights</h2>
          <p className="text-gray-600 mt-2">Quantifying my impact through data.</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-2"></div>
        </div>
        
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat: Stat, index: number) => (
            <div key={index} className="bg-background-gray text-center p-8 rounded-lg shadow-md border-b-4 border-primary-light hover:border-primary transition-all duration-300">
              <stat.icon className="h-12 w-12 mx-auto text-primary mb-4" />
              {isVisible && <AnimatedCounter value={stat.value} suffix={stat.suffix} />}
              <p className="text-lg font-semibold text-gray-700 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DataVizSection;