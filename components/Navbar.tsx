
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Aarav Sureka
            </span>
          </div>
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-6">
              <a href="#home" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Home</a>
              <a href="#about" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">About</a>
              <a href="#projects" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Projects</a>
              <a href="#skills" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Skills</a>
              <a href="#contact" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Contact</a>
              <a href="#assistant" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-indigo-500/20">Ask AI</a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
