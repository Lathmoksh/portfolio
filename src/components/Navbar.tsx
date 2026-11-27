import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { FileDown, Github, Linkedin, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'Standards', href: '#engineering-standards' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${isScrolled ? 'bg-[#FCFBF9]/95 backdrop-blur-md border-b border-[#E5E0D5] shadow-xs' : 'bg-[#F5F3EC] border-b border-[#E5E0D5]/70'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <span className="font-bold text-[#181715] tracking-tight text-base sm:text-lg whitespace-nowrap">
              {personalInfo.name}
            </span>
            <span className="text-[#D5CFC2] hidden sm:inline-block">/</span>
            <span className="text-xs font-medium text-[#6E695E] hidden lg:inline-block whitespace-nowrap">
              {personalInfo.title}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-semibold text-[#5A544A] hover:text-[#181715] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-[#5A544A] hover:text-[#181715] hover:bg-[#EFECE3] rounded transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-[#5A544A] hover:text-[#181715] hover:bg-[#EFECE3] rounded transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.resumePath}
              download="Moksh_Lath_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#F5F3EC] bg-[#181715] hover:bg-[#2C2925] rounded transition-colors shadow-xs ml-1 whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              Resume (PDF)
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#5A544A] hover:text-[#181715] rounded hover:bg-[#EFECE3]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FCFBF9] border-b border-[#E5E0D5] px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-[#3C3933] hover:text-[#181715] hover:bg-[#EFECE3] rounded"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#E5E0D5] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#5A544A] hover:text-[#181715] flex items-center gap-1"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#5A544A] hover:text-[#181715] flex items-center gap-1"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
            <a
              href={personalInfo.resumePath}
              download="Moksh_Lath_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-[#F5F3EC] bg-[#181715] rounded"
            >
              <FileDown className="w-3.5 h-3.5" /> Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
