
import React from 'react';
import { features } from '../constants';
import { Feature } from '../types';

const FeatureCard: React.FC<{ feature: Feature; index: number }> = ({ feature, index }) => (
    <div className="bg-dark-card p-6 rounded-lg border border-slate-700/50 transform hover:-translate-y-2 transition-transform duration-300 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s`}}>
        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-brand-primary/20 text-brand-primary mb-4">
            <feature.icon className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
        <p className="text-dark-subtle">{feature.description}</p>
    </div>
);


const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Everything You Need to Succeed
          </h2>
          <p className="mt-4 text-lg text-dark-subtle">
            Our platform is packed with powerful features designed to streamline your development workflow from start to finish.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
