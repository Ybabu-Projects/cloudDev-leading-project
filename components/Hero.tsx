import React from 'react';
import Button from './Button';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section id="home" className="py-20 md:py-32 bg-grid-pattern">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Build & Deploy in the Cloud, Faster Than Ever.
          </h1>
          <p className="text-lg md:text-xl text-dark-subtle mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            CloudDev Pro is the all-in-one platform for modern developers to design, code, and ship high-quality applications with unparalleled speed and collaboration.
          </p>
          <div className="flex justify-center space-x-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Button size="lg" onClick={onGetStarted}>Start Your Free Trial</Button>
            <Button size="lg" variant="secondary">
              View Docs
            </Button>
          </div>
        </div>
      </div>
       <style>{`
        .bg-grid-pattern {
          background-image:
            linear-gradient(to right, #1e293b 1px, transparent 1px),
            linear-gradient(to bottom, #1e293b 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
    </section>
  );
};

export default Hero;