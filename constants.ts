
import { Code, GitBranch, ShieldCheck, Users, Zap, Server } from 'lucide-react';
import { NavLink, Feature, Testimonial, PricingTier, Client, User, Project } from './types';

export const navLinks: NavLink[] = [
  { id: 'features', title: 'Features' },
  { id: 'testimonials', title: 'Testimonials' },
  { id: 'pricing', title: 'Pricing' },
];

export const features: Feature[] = [
  {
    icon: Zap,
    title: 'Instant Deployments',
    description: 'Push your code and see it live in seconds. Our CI/CD pipeline is optimized for speed and reliability.',
  },
  {
    icon: GitBranch,
    title: 'Seamless Collaboration',
    description: 'Work with your team in a shared environment. Review code, manage tasks, and track progress together.',
  },
  {
    icon: Code,
    title: 'Powerful IDE',
    description: 'A full-featured, web-based IDE that lets you code, build, and debug your applications from anywhere.',
  },
  {
    icon: Users,
    title: 'Team Management',
    description: 'Easily manage user roles and permissions to ensure secure access to your projects and resources.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-Grade Security',
    description: 'Your code and data are protected with industry-leading security standards and practices.',
  },
  {
    icon: Server,
    title: 'Scalable Infrastructure',
    description: 'Our platform is built on a scalable infrastructure that grows with your needs, from small projects to large-scale applications.',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: "CloudDev Pro has completely transformed our development workflow. We're shipping features faster than ever before.",
    name: 'Jane Doe',
    title: 'Lead Engineer, TechCorp',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    quote: "The collaboration features are a game-changer for our remote team. It's like we're all in the same room.",
    name: 'John Smith',
    title: 'CTO, Innovate LLC',
    avatar: 'https://i.pravatar.cc/150?img=2',
  },
  {
    quote: "I was skeptical at first, but the web-based IDE is incredibly powerful and responsive. I can code from anywhere.",
    name: 'Emily White',
    title: 'Freelance Developer',
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
];

export const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    description: 'For individuals and small teams getting started.',
    price: '$0',
    frequency: '/ month',
    features: ['1 User', '1 Project', '1GB Storage', 'Community Support'],
    cta: 'Start for Free',
  },
  {
    name: 'Pro',
    description: 'For growing teams that need more power and support.',
    price: '$49',
    frequency: '/ month',
    features: ['10 Users', 'Unlimited Projects', '100GB Storage', 'Priority Email Support', 'Advanced Analytics'],
    cta: 'Choose Pro',
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with custom needs.',
    price: 'Contact Us',
    frequency: '',
    features: ['Unlimited Users', 'Dedicated Infrastructure', '24/7 Phone Support', 'Custom Integrations', 'SLA'],
    cta: 'Contact Sales',
  },
];

export const mockClients: Client[] = [
  { id: 'cli-1', name: 'Innovate LLC', email: 'contact@innovate.com', status: 'Active' },
  { id: 'cli-2', name: 'TechCorp', email: 'billing@techcorp.com', status: 'Active' },
  { id: 'cli-3', name: 'Solutions Inc.', email: 'support@solutions.com', status: 'Pending' },
  { id: 'cli-4', name: 'DataStream', email: 'admin@datastream.io', status: 'Inactive' },
];

export const mockUsers: User[] = [
  { id: 'usr-1', name: 'Alice Johnson', email: 'alice@clouddev.pro', role: 'Admin', lastLogin: '2 hours ago' },
  { id: 'usr-2', name: 'Bob Williams', email: 'bob@clouddev.pro', role: 'Developer', lastLogin: '1 day ago' },
  { id: 'usr-3', name: 'Charlie Brown', email: 'charlie@clouddev.pro', role: 'Developer', lastLogin: '5 minutes ago' },
  { id: 'usr-4', name: 'Diana Miller', email: 'diana@clouddev.pro', role: 'Viewer', lastLogin: '3 days ago' },
];

export const mockProjects: Project[] = [
  { id: 'proj-1', name: 'Website Redesign', description: 'Complete overhaul of the marketing website.', status: 'On Track', lastUpdate: '2 hours ago' },
  { id: 'proj-2', name: 'Mobile App API', description: 'Developing the new v2 API for the mobile app.', status: 'On Track', lastUpdate: '1 day ago' },
  { id: 'proj-3', name: 'Data Analytics Platform', description: 'Building a new platform for data visualization.', status: 'At Risk', lastUpdate: '5 minutes ago' },
  { id: 'proj-4', name: 'Q4 Marketing Campaign', description: 'Assets and landing pages for the new campaign.', status: 'Completed', lastUpdate: '3 days ago' },
];
