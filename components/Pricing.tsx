
import React from 'react';
import { Check } from 'lucide-react';
import { pricingTiers } from '../constants';
import Button from './Button';
import { PricingTier } from '../types';

const PricingCard: React.FC<{ tier: PricingTier }> = ({ tier }) => {
    const isFeatured = tier.name === 'Pro';
    return (
        <div className={`rounded-lg border p-8 flex flex-col ${isFeatured ? 'bg-dark-card border-brand-primary' : 'bg-dark-card border-slate-700/50'}`}>
            {isFeatured && (
                <div className="text-center mb-4">
                    <span className="bg-brand-primary text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">Most Popular</span>
                </div>
            )}
            <h3 className="text-2xl font-bold text-white text-center">{tier.name}</h3>
            <p className="text-dark-subtle text-center mt-2">{tier.description}</p>
            <div className="mt-8 mb-8 text-center">
                <span className="text-5xl font-extrabold text-white">{tier.price}</span>
                <span className="text-dark-subtle ml-1">{tier.frequency}</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
                {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 text-brand-primary flex-shrink-0 mr-3 mt-1" />
                        <span className="text-dark-text">{feature}</span>
                    </li>
                ))}
            </ul>
            <Button variant={isFeatured ? 'primary' : 'secondary'} className="w-full mt-auto">
                {tier.cta}
            </Button>
        </div>
    );
};

const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="py-20 md:py-28">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                        Find the Perfect Plan
                    </h2>
                    <p className="mt-4 text-lg text-dark-subtle">
                        Start for free and scale as you grow. Our pricing is simple and transparent.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {pricingTiers.map((tier) => (
                        <PricingCard key={tier.name} tier={tier} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
