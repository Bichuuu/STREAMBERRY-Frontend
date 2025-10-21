import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex space-x-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <Facebook size={24} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <Instagram size={24} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <Twitter size={24} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <Youtube size={24} />
          </a>
        </div>

        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Audio Description
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Help Centre
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Gift Cards
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Media Centre
            </a>
          </div>
          
          <div className="space-y-3">
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Investor Relations
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Jobs
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Terms of Use
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Privacy
            </a>
          </div>
          
          <div className="space-y-3">
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Legal Notices
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Cookie Preferences
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Corporate Information
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Contact Us
            </a>
          </div>
          
          <div className="space-y-3">
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Speed Test
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Only on Netflix
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Account
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Redeem Gift Cards
            </a>
          </div>
        </div>

        
        <div className="mb-8">
          <div className="inline-flex items-center space-x-2 border border-gray-600 rounded px-4 py-2 text-sm">
            <Globe size={16} />
            <select className="bg-transparent text-gray-400 focus:outline-none">
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="te">తెలుగు</option>
              <option value="ta">தமிழ்</option>
            </select>
          </div>
        </div>

        
        <div className="mb-8">
          <p className="text-sm text-gray-500">
            Service Code: 
            <span className="ml-1 text-gray-400">Streamberry India</span>
          </p>
        </div>

       
        <div className="text-sm text-gray-500">
          <p>© 2024 Netflix, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;