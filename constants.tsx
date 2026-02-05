
import React from 'react';
import { NavItem } from './types';
import { Monitor, Smartphone, TrendingUp } from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
];

export const COMPANY_DETAILS = {
  name: 'IT Solution Texas',
  address: '702 S Washington St, Beeville, TX 78102, United States',
  phone: '+1 361-542-2005',
  email: 'divinewolf702@gmail.com',
};

export const SERVICES = [
  {
    title: 'Website Development',
    description: 'High-conversion, SEO-optimized web solutions for US businesses. We build fast, responsive, and secure websites that turn American visitors into loyal customers.',
    icon: <Monitor className="w-10 h-10 text-indigo-600" />,
  },
  {
    title: 'Mobile Application Development',
    description: 'Custom iOS and Android solutions designed in Texas. We create intuitive, scalable apps that help US brands dominate the mobile marketplace.',
    icon: <Smartphone className="w-10 h-10 text-indigo-600" />,
  },
  {
    title: 'Digital Marketing',
    description: 'Data-driven growth strategies targeting the USA market. From local Beeville SEO to nationwide PPC campaigns, we maximize your ROI.',
    icon: <TrendingUp className="w-10 h-10 text-indigo-600" />,
  },
];

export const WORKFLOW_STEPS = [
  { id: 1, title: 'Requirement Discussion', desc: 'Understand goals, features, and target audience.' },
  { id: 2, title: 'Proposal & Approval', desc: 'Clear proposal with specific pricing and timeline.' },
  { id: 3, title: 'Agreement & Project Start', desc: 'Confirmation and advance payment to initiate the build.' },
  { id: 4, title: 'Design & Development', desc: 'UI/UX design, content creation, and technical coding.' },
  { id: 5, title: 'Review & Revisions', desc: 'Client feedback loops with refinements for perfection.' },
  { id: 6, title: 'Delivery & Launch', desc: 'Project handover and official deployment to the market.' },
];

export const PACKAGES = {
  website: [
    { name: 'Basic Website', price: '$800', bestFor: 'Small Businesses', pages: '5-7', features: ['Custom UI/UX', 'Mobile Responsive', 'CMS & Contact Form', 'Google Map Integration'], misses: ['Admin Dashboard', 'E-Commerce', 'SEO Optimization'] },
    { name: 'Business Website', price: '$1,500', bestFor: 'Growing Brands', pages: 'Up to 12', features: ['Custom UI/UX', 'Mobile Responsive', 'CMS & Contact Form', 'Limited Google Maps', 'Admin Dashboard', 'E-Commerce & Booking'], misses: ['Full SEO Optimization'] },
    { name: 'Custom Web App', price: '$3,000+', bestFor: 'Enterprise Solutions', pages: 'Custom', features: ['Custom UI/UX', 'Mobile Responsive', 'CMS & Contact Form', 'Custom Maps', 'Admin Dashboard', 'E-Commerce & Booking', 'SEO Optimization', 'Database Integration'], misses: [] },
  ],
  mobile: [
    { name: 'MVP App', price: '$3,000', bestFor: 'Startups & Validation', platforms: 'Android / iOS', features: ['Core Features', 'Custom UI/UX', 'Basic API Integration', 'User Auth', 'App Store Deployment'], misses: ['Push Notifications', 'Payment Gateway'] },
    { name: 'Full-Scale App', price: '$5,000+', bestFor: 'Enterprise Apps', platforms: 'Android & iOS', features: ['Full Core Features', 'Custom UI/UX', 'Admin Development', 'Advanced API', 'User Auth', 'Push Notifications', 'Payment Gateway', 'Testing & QA', 'App Store Deployment'], misses: [] },
  ],
  marketing: [
    { name: 'Starter Plan', price: '$450/mo', bestFor: 'Small Businesses', platforms: '2 Platforms', features: ['Social Media Management', 'Targeted Ads', 'Basic Content Creation', 'Monthly Reports'], misses: ['Lead Gen', 'Email Marketing', 'A/B Testing'] },
    { name: 'Growth Plan', price: '$750/mo', bestFor: 'Growing Brands', platforms: 'Multi-platform', features: ['Social Media Management', 'Targeted Ads', 'SEO Optimization', 'Standard Content', 'Monthly Reports', 'Lead Generation', 'Email Marketing', 'A/B Testing'], misses: [] },
    { name: 'Scale Plan', price: '$1,250/mo', bestFor: 'Full Digital Growth', platforms: 'Total Optimization', features: ['Elite Social Management', 'Full Ad Strategy', 'Complete SEO', 'Pro Content Creation', 'Pro Reports', 'Optimized Lead Gen', 'Full Email Marketing', 'Advanced A/B Testing'], misses: [] },
  ]
};
