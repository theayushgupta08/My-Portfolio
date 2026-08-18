import React from 'react';
import { motion } from 'framer-motion';
import { socialLinksicons } from '../constants';
import { styles } from '../styles';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-primary relative overflow-hidden z-0 border-t border-glass-border pt-12 pb-6">
      <div className={`${styles.paddingX} max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6`}>
        {/* Brand / Copy */}
        <div className="flex flex-col items-center md:items-start">
          <h2 className="text-white-100 font-sora font-bold text-xl mb-1">Ayush Gupta</h2>
          <p className="text-secondary font-inter text-sm">
            &copy; {currentYear} All rights reserved.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          {socialLinksicons.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-glass-surface border border-glass-border flex items-center justify-center hover:bg-accent-purple/10 hover:border-accent-purple/30 transition-all duration-300 group"
              aria-label={social.alt}
            >
              <img
                src={social.icon}
                alt={social.alt}
                className="w-5 h-5 object-contain opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Made with love text */}
      <div className="w-full flex justify-center mt-8">
        <p className="text-secondary font-inter text-sm flex items-center gap-1.5">
          Made with 
          <span className="text-red-500 animate-pulse">❤️</span> 
          by <span className="text-white-100 font-medium">Ayush</span>
        </p>
      </div>

      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-12 bg-gradient-to-t from-accent-purple/10 to-transparent blur-xl pointer-events-none -z-10"></div>
    </footer>
  );
};

export default Footer;
