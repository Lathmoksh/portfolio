import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { EngineeringPractices } from './components/EngineeringPractices';
import { ExperienceSkills } from './components/ExperienceSkills';
import { ContactFooter } from './components/ContactFooter';

export const App: React.FC = () => {
  return (
    <div className="bg-[#F5F3EC] text-[#181715] min-h-screen selection:bg-[#181715] selection:text-[#F5F3EC] font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProjects />
        <EngineeringPractices />
        <ExperienceSkills />
      </main>
      <ContactFooter />
    </div>
  );
};

export default App;
