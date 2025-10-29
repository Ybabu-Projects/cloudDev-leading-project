
import { LucideIcon } from 'lucide-react';

export type Role = 'user' | 'client';

export interface AuthState {
  isAuthenticated: boolean;
  role: Role | null;
}

export interface NavLink {
  id: string;
  title: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

export interface PricingTier {
  name: string;
  description: string;
  price: string;
  frequency: string;
  features: string[];
  cta: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Pending' | 'Inactive';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Developer' | 'Viewer';
  lastLogin: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'On Track' | 'At Risk' | 'Completed';
  lastUpdate: string;
}
