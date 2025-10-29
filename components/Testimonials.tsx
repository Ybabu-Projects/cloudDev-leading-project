
import React from 'react';
import { testimonials } from '../constants';
import { Testimonial } from '../types';

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-dark-card p-8 rounded-lg border border-slate-700/50 flex flex-col h-full">
        <p className="text-dark-text flex-grow">"{testimonial.quote}"</p>
        <div className="flex items-center mt-6">
            <img src={testimonial.avatar} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
            <div className="ml-4">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-dark-subtle text-sm">{testimonial.title}</p>
            </div>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-dark-bg/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Trusted by Developers Worldwide
          </h2>
          <p className="mt-4 text-lg text-dark-subtle">
            Hear what our users have to say about their experience with CloudDev Pro.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
