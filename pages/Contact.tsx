import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="bg-rice min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-rounded font-extrabold text-4xl text-center text-charcoal mb-12">Get in Touch</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Info Card */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h2 className="font-rounded font-bold text-2xl mb-8 text-salmon">Contact Info</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-wasabi/20 p-3 rounded-full text-green-700">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">Location</h4>
                  <p className="text-gray-500">18 King William St<br/>Adelaide SA 5000</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-salmon/20 p-3 rounded-full text-salmon">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">Phone</h4>
                  <p className="text-gray-500">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-seablue/20 p-3 rounded-full text-seablue">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">Email</h4>
                  <p className="text-gray-500">hello@umaigo.com.au</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-full text-orange-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal">Visit Us</h4>
                  <p className="text-gray-500">Mon - Fri: 10:30 AM - 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h2 className="font-rounded font-bold text-2xl mb-8 text-salmon">Send us a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-salmon focus:ring-2 focus:ring-salmon/20 outline-none transition-all" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-salmon focus:ring-2 focus:ring-salmon/20 outline-none transition-all" placeholder="Your email" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-salmon focus:ring-2 focus:ring-salmon/20 outline-none transition-all" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-salmon text-white font-bold py-4 rounded-xl shadow-lg hover:bg-orange-600 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};