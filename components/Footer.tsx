import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-rice py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-rounded font-bold text-2xl mb-4 text-salmon">UMAI GO</h3>
            <p className="text-gray-400 leading-relaxed">
              Bringing Japanese heat and Hawaiian chill to your bowl. Fresh ingredients, bold flavors, made just for you.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-wasabi">Visit Us</h4>
            <p className="text-gray-400">18 King William St</p>
            <p className="text-gray-400">Adelaide SA 5000</p>
            <p className="text-gray-400 mt-2">Mon-Fri: 10:30am - 7:00pm</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-wasabi">Contact</h4>
            <p className="text-gray-400">hello@umaigo.com.au</p>
            <div className="flex gap-4 mt-4">
              {/* Social Placeholders */}
              <div className="w-8 h-8 bg-gray-600 rounded-full hover:bg-salmon transition-colors cursor-pointer"></div>
              <div className="w-8 h-8 bg-gray-600 rounded-full hover:bg-salmon transition-colors cursor-pointer"></div>
              <div className="w-8 h-8 bg-gray-600 rounded-full hover:bg-salmon transition-colors cursor-pointer"></div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Umai Go. All rights reserved.
        </div>
      </div>
    </footer>
  );
};