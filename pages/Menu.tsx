
import React from 'react';
import { MenuSection } from '../components/MenuSection';

export const Menu: React.FC = () => {
  return (
    <div className="bg-rice min-h-screen pt-12 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <h1 className="font-rounded font-extrabold text-5xl text-charcoal mb-4">
          Our Menu
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          Fresh ingredients, bold flavors, and infinite possibilities.
        </p>
      </div>
      <MenuSection />
    </div>
  );
};
