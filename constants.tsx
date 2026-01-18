
import React from 'react';
import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'acsx1',
    title: 'ACSX1 ERP',
    description: 'A comprehensive Odoo-based enterprise resource planning solution tailored for business operations.',
    url: 'https://acsx1.odoo.com',
    tags: ['Odoo', 'ERP', 'Python'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sbsc',
    title: 'SBSC Portal',
    description: 'Dynamic business service portal developed with the Odoo framework to streamline customer interactions.',
    url: 'https://sbsc.odoo.com',
    tags: ['Web Dev', 'Odoo', 'Business'],
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sbscpos',
    title: 'SBSC POS System',
    description: 'A dedicated Point of Sale system optimized for retail management and inventory tracking.',
    url: 'https://sbscpos.odoo.com',
    tags: ['POS', 'Retail', 'Database'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'godaddy-1',
    title: 'Professional Portfolio Alpha',
    description: 'One of my early professional deployments showcasing modern web aesthetics and responsive design.',
    url: 'https://site-mqh1v60ub.godaddysites.com/',
    tags: ['GoDaddy', 'Design', 'Frontend'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'godaddy-2',
    title: 'Corporate Landing Page',
    description: 'High-performance landing page designed for maximum conversion and sleek user experience.',
    url: 'https://site-w6s2brxkh.godaddysites.com/',
    tags: ['UI/UX', 'Landing Page', 'SEO'],
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800'
  }
];

export const SKILL_CATEGORIES = [
  {
    title: "Development",
    skills: ["Python", "JavaScript", "TypeScript", "React", "HTML5/CSS3", "PostgreSQL"]
  },
  {
    title: "Odoo Ecosystem",
    skills: ["Odoo Framework", "Module Customization", "XML-RPC API", "QWeb Reporting", "ERP Workflows"]
  },
  {
    title: "Design & Tools",
    skills: ["Tailwind CSS", "Figma", "GoDaddy Builder", "Git/GitHub", "Docker", "UI/UX Design"]
  }
];

export const SKILLS = [
  'Python', 'Odoo Framework', 'React', 'TypeScript', 'Tailwind CSS', 'Web Design', 'ERP Implementation', 'Database Management'
];
