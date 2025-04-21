'use client';

import React, { useEffect } from 'react';
import { useNavHighlight } from '@/lib/useNavHighlight';

const sections = [
  { id: 'services', name: 'Services' },
  { id: 'experience', name: 'Experience' },
  { id: 'membership', name: 'Membership' },
  { id: 'socialLife', name: 'Social Life' },
  { id: 'concierge', name: 'Concierge' },
  { id: 'cta', name: 'Contact' },
];

export default function SideNav() {
  const activeSection = useNavHighlight(sections);
  
  return (
    <nav className="fixed left-10 top-1/2 transform -translate-y-1/2 z-50 opacity-90 transition-opacity duration-700 hover:opacity-100">
      <ul className="flex flex-col space-y-6">
        {sections.map(({ id, name }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeSection === id ? 'nav-link--active' : 'nav-link'}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
} 