import React from 'react';
import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-bold">PropSpace</span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Your trusted platform for finding the perfect property. Browse, list, and manage real estate with ease.
            </p>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-1 sm:space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm">Browse Properties</a>
              </li>
              <li>
                <a href="/dashboard" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm">My Dashboard</a>
              </li>
              <li>
                <a href="/profile" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm">Profile Settings</a>
              </li>
              <li>
                <a href="/login" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm">Login</a>
              </li>
              <li>
                <a href="/register" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm">Register</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contact Us</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm break-all">support@propspace.com</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm">123 Real Estate Ave, NY 10001</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Follow Us</h3>
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" className="bg-gray-800 p-2 sm:p-3 rounded-full hover:bg-blue-600 transition-colors">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 sm:p-3 rounded-full hover:bg-blue-400 transition-colors">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 sm:p-3 rounded-full hover:bg-pink-600 transition-colors">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 sm:p-3 rounded-full hover:bg-blue-700 transition-colors">
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
            <div className="mt-4 sm:mt-6">
              <h4 className="text-xs sm:text-sm font-semibold mb-2">Newsletter</h4>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 sm:px-4 py-2 rounded-l-lg sm:rounded-l-lg rounded-r-lg sm:rounded-r-none bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                />
                <button className="bg-blue-600 px-4 py-2 rounded-r-lg sm:rounded-r-lg rounded-l-lg sm:rounded-l-none hover:bg-blue-700 transition-colors text-xs sm:text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs sm:text-sm text-center md:text-left">
              © 2026 PropSpace. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center md:justify-end gap-3 sm:gap-6">
              <a href="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
