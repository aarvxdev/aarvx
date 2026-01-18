
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800" 
                alt="Developer workspace" 
                className="w-full h-full object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-zinc-900 border border-white/10 p-6 rounded-2xl shadow-2xl">
              <p className="text-3xl font-bold text-indigo-500">13</p>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Years Old</p>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The Journey of a <span className="text-indigo-400">Teen Developer</span></h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                My passion for technology began when I was 11, exploring how complex systems could solve everyday problems. By 12, I was deep into the Odoo ecosystem, fascinated by its ability to streamline business operations through unified ERP solutions.
              </p>
              <p>
                Today, I focus on building robust business applications that are not only functional but also intuitive. I believe age is just a number when it comes to engineering quality code and delivering professional results.
              </p>
              <div className="pt-6 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-white font-bold">10+</p>
                  <p className="text-sm">Projects Completed</p>
                </div>
                <div>
                  <p className="text-white font-bold">Odoo</p>
                  <p className="text-sm">Core Specialization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
