
import React from 'react';
import { Github, Twitter, Linkedin, Cloud } from 'lucide-react';

const socialLinks = [
  { icon: Twitter, href: '#' },
  { icon: Github, href: '#' },
  { icon: Linkedin, href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Cloud className="h-6 w-6 text-brand-primary" />
            <span className="text-lg font-semibold text-white">CloudDev Pro</span>
          </div>
          <p className="text-dark-subtle text-sm">
            &copy; {new Date().getFullYear()} CloudDev Pro. All rights reserved.
          </p>
          <div className="flex space-x-4">
            {socialLinks.map((link, index) => (
              <a key={index} href={link.href} className="text-dark-subtle hover:text-brand-primary transition-colors duration-300">
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
