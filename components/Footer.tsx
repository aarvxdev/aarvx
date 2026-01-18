
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-lg font-bold text-white">Aarav Sureka</span>
          <p className="text-gray-500 text-sm mt-1">Building digital experiences since age 12.</p>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">GitHub</a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
        </div>
        
        <div className="text-gray-500 text-xs">
          © {new Date().getFullYear()} Aarav Sureka. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
