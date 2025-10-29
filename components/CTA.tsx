import React from 'react';
import Button from './Button';

interface CTAProps {
  onGetStarted: () => void;
}

const CTA: React.FC<CTAProps> = ({ onGetStarted }) => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="bg-dark-card rounded-lg p-10 md:p-16 text-center border border-slate-700/50">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Revolutionize Your Workflow?
          </h2>
          <p className="text-dark-subtle text-lg max-w-2xl mx-auto mb-8">
            Join thousands of developers who are building better software, faster. Sign up for CloudDev Pro today and experience the future of cloud development.
          </p>
          <Button size="lg" onClick={onGetStarted}>Start Building for Free</Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;