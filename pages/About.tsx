import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-rounded font-extrabold text-5xl text-center text-charcoal mb-12">Our Story</h1>
        
        <div className="prose prose-lg mx-auto text-gray-600 leading-loose">
          <p className="mb-6">
            Welcome to <strong className="text-salmon">UMAI GO</strong>. We started with a simple idea: fresh food shouldn't be boring, and fast food shouldn't be unhealthy.
          </p>
          <p className="mb-6">
            Inspired by the vibrant street food culture of Tokyo and the laid-back vibes of Hawaii, we created a menu that brings the best of both worlds into one bowl. Our ingredients are sourced fresh daily, from our sashimi-grade salmon to our crisp, locally grown kale.
          </p>
          <p>
            Whether you're grabbing a quick lunch or sitting down for a dinner with friends, we believe every bite should be a moment of joy. That's why we put so much care into our sauces, our prep, and our service.
          </p>
        </div>

        <div className="mt-12 bg-rice p-8 rounded-3xl text-center">
          <h3 className="font-rounded font-bold text-2xl text-charcoal mb-4">Our Mission</h3>
          <p className="text-gray-600 italic">
            "To serve happiness in a bowl, one fresh ingredient at a time."
          </p>
        </div>
      </div>
    </div>
  );
};