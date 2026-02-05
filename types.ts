
// Fix: Added React import to resolve the 'Cannot find namespace React' error on line 5
import React from 'react';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface NavItem {
  label: string;
  path: string;
}
