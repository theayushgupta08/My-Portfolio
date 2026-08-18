import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { styles } from '../styles';
import { navLinks, mentorLinks } from '../constants';
import { logo } from '../assets';
import { ChevronDown, Download, User, Briefcase, FolderKanban, Mail, GraduationCap, Award, Trophy, BarChart3, MoreVertical, Handshake, Code2 } from 'lucide-react';
import HireMe from './HireMe';

// Primary navigation items (always visible)
const primaryNavLinks = navLinks.filter(link => 
  ['about', 'work', 'projects', 'contact'].includes(link.id)
);

// Secondary navigation items (in dropdown)
const secondaryNavLinks = navLinks.filter(link => 
  !link.download && !['about', 'work', 'projects', 'contact'].includes(link.id)
);

// Icon mapping for nav items
const navIcons = {
  about: User,
  work: Briefcase,
  projects: FolderKanban,
  contact: Mail,
  education: GraduationCap,
  certificates: Award,
  awards: Trophy,
  statistics: BarChart3,
  tech: Code2,
};

const Navbar = () => {
  const [Active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showHireMe, setShowHireMe] = useState(false);
  const [showMentorMenu, setShowMentorMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreMenuRef = useRef(null);
  const mentorMenuRef = useRef(null);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActive(id);
      setShowMoreMenu(false);
    }
  };

  // Track scroll for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target)) {
        setShowMoreMenu(false);
      }
      if (mentorMenuRef.current && !mentorMenuRef.current.contains(event.target)) {
        setShowMentorMenu(false);
      }
    };

    if (showMoreMenu || showMentorMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMoreMenu, showMentorMenu]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks
        .filter(link => !link.download)
        .map(link => ({
          id: link.id,
          element: document.getElementById(link.id)
        }))
        .filter(section => section.element);

      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element.offsetTop <= scrollPosition) {
          setActive(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`${styles.paddingX} w-full flex items-center py-4 fixed top-0 z-20 transition-all duration-500 ${
        scrolled 
          ? 'bg-primary/90 backdrop-blur-xl border-b border-glass-border shadow-lg shadow-black/20' 
          : 'bg-transparent'
      }`} 
      role="navigation" 
      aria-label="Main navigation"
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link 
          to="/" 
          className='flex items-center gap-3 group' 
          onClick={() => { setActive(""); window.scrollTo(0, 0); }}
          aria-label="Home - Ayush Gupta Portfolio"
        >
          <div className='relative'>
            <img className='w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-110' src={logo} alt='Ayush Gupta Logo' />
            <div className='absolute inset-0 bg-accent-purple/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
          </div>
          <p className='text-white-100 font-sora font-bold cursor-pointer text-[18px] transition-colors duration-300 group-hover:text-accent-purple'>Ayush Gupta</p>
        </Link>
        
        {/* Desktop Navigation */}
        <div className='hidden lg:flex items-center gap-1'>
          <ul className='list-none flex flex-row gap-0.5' role="menubar">
            {primaryNavLinks.map((link) => {
              const Icon = navIcons[link.id];
              return (
                <li key={link.id} role="none">
                  <a 
                    href={`/${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-label={`Navigate to ${link.title} section`}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-inter font-medium transition-all duration-300 ${
                      Active === link.id 
                        ? 'text-white-100 bg-accent-purple/15 border border-accent-purple/20' 
                        : 'text-secondary hover:text-white-100 hover:bg-glass-hover'
                    }`}
                  >
                    {Icon && <Icon className='w-4 h-4' />}
                    <span>{link.title}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* More Dropdown */}
          <div className='relative' ref={moreMenuRef}>
            <button
              onClick={() => setShowMoreMenu(!showMoreMenu)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-inter font-medium transition-all duration-300 ${
                showMoreMenu || secondaryNavLinks.some(link => Active === link.id)
                  ? 'text-white-100 bg-accent-purple/15 border border-accent-purple/20' 
                  : 'text-secondary hover:text-white-100 hover:bg-glass-hover'
              }`}
              aria-label="More menu"
              aria-expanded={showMoreMenu}
            >
              <MoreVertical className='w-4 h-4' />
              <span>More</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${showMoreMenu ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showMoreMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className='absolute top-full right-0 mt-2 w-52 bg-elevated/95 backdrop-blur-xl rounded-xl shadow-glass border border-glass-border overflow-hidden z-50'
                >
                  <ul className='py-2'>
                    {secondaryNavLinks.map((link, index) => {
                      const Icon = navIcons[link.id];
                      return (
                        <motion.li
                          key={link.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <a
                            href={`/${link.id}`}
                            onClick={(e) => handleNavClick(e, link.id)}
                            className={`flex items-center gap-3 px-4 py-2.5 text-sm font-inter transition-all duration-200 ${
                              Active === link.id
                                ? 'text-white-100 bg-accent-purple/15'
                                : 'text-secondary hover:text-white-100 hover:bg-glass-hover'
                            }`}
                          >
                            {Icon && <Icon className='w-4 h-4' />}
                            <span>{link.title}</span>
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mentorship Button */}
          <div className='relative' ref={mentorMenuRef}>
            <button
              onClick={() => setShowMentorMenu(!showMentorMenu)}
              className={`flex items-center gap-2 px-4 py-2.5 ml-2 rounded-xl text-sm font-inter font-semibold transition-all duration-300 hover:scale-105 border ${
                showMentorMenu
                  ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-lg shadow-emerald-500/10'
                  : 'bg-glass-surface text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/10 hover:border-emerald-500/30'
              }`}
              aria-label="Mentorship"
              aria-expanded={showMentorMenu}
            >
              <GraduationCap className='w-4 h-4' />
              <span>Mentorship</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${showMentorMenu ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showMentorMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className='absolute top-full right-0 mt-2 w-64 bg-elevated/95 backdrop-blur-xl rounded-xl shadow-glass border border-emerald-500/15 overflow-hidden z-50'
                >
                  <div className='p-3 border-b border-emerald-500/10'>
                    <p className='text-white-100 text-sm font-sora font-semibold'>Book a Mentorship Session</p>
                    <p className='text-secondary text-xs mt-0.5'>Choose a platform to connect</p>
                  </div>
                  <div className='p-2 flex flex-col gap-1'>
                    {mentorLinks.map((mentor, index) => (
                      <motion.a
                        key={index}
                        href={mentor.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setShowMentorMenu(false)}
                        className='flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-emerald-500/10 transition-all duration-200 group'
                      >
                        <div className='w-10 h-10 rounded-lg bg-glass-surface border border-emerald-500/15 flex items-center justify-center group-hover:border-emerald-500/30 transition-colors'>
                          <img src={mentor.icon} alt={mentor.alt} className='w-6 h-6 object-contain' />
                        </div>
                        <div>
                          <p className='text-white-100 text-sm font-inter font-medium group-hover:text-emerald-400 transition-colors'>{mentor.alt}</p>
                          <p className='text-secondary text-xs'>{mentor.description}</p>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Hire Me Button */}
          <button
            onClick={() => setShowHireMe(true)}
            className='group relative flex items-center gap-2 px-5 py-2.5 ml-2 rounded-xl text-sm font-inter font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105'
            aria-label="Hire Me"
          >
            <div className='absolute inset-0 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl'></div>
            <div className='absolute inset-0 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300'></div>
            <Handshake className='w-4 h-4 relative z-10' />
            <span className='relative z-10'>Hire Me</span>
          </button>

          {/* Resume Button */}
          <a
            href={navLinks.find(l => l.download)?.url}
            download="Ayush_Gupta.pdf"
            className='flex items-center gap-2 px-5 py-2.5 ml-2 rounded-xl border border-accent-purple/30 text-accent-purple text-sm font-inter font-semibold hover:bg-accent-purple/10 hover:border-accent-purple/50 transition-all duration-300 hover:scale-105'
            aria-label="Download Resume"
          >
            <Download className='w-4 h-4' />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Navigation */}
        <div className='lg:hidden flex flex-1 justify-end items-center gap-2'>
          {/* Mobile Hire Me */}
          <button
            onClick={() => { setShowHireMe(true); setToggle(false); }}
            className='flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-xs font-semibold'
            aria-label="Hire Me"
          >
            <Handshake className='w-3.5 h-3.5' />
            <span className='hidden sm:inline'>Hire</span>
          </button>

          {/* Mobile Resume */}
          <a
            href={navLinks.find(l => l.download)?.url}
            download="Ayush_Gupta.pdf"
            className='flex items-center gap-1.5 px-3 py-2 rounded-lg border border-accent-purple/30 text-accent-purple text-xs font-semibold'
            aria-label="Download Resume"
          >
            <Download className='w-3.5 h-3.5' />
            <span className='hidden sm:inline'>Resume</span>
          </a>

          {/* Hamburger */}
          <button
            type="button"
            aria-label={toggle ? "Close menu" : "Open menu"}
            aria-expanded={toggle}
            aria-controls="mobile-menu"
            onClick={() => setToggle(!toggle)}
            className="p-2 rounded-lg hover:bg-glass-hover transition-colors"
          >
            <div className='w-6 h-6 flex flex-col justify-center items-center gap-1.5'>
              <span className={`block w-5 h-0.5 bg-white-100 transition-all duration-300 ${toggle ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-5 h-0.5 bg-white-100 transition-all duration-300 ${toggle ? 'opacity-0' : ''}`}></span>
              <span className={`block w-5 h-0.5 bg-white-100 transition-all duration-300 ${toggle ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
          
          <AnimatePresence>
            {toggle && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className='flex flex-col p-6 bg-elevated/95 backdrop-blur-xl absolute top-20 right-4 w-64 z-10 rounded-xl shadow-glass border border-glass-border'
                role="menu"
                aria-label="Mobile navigation menu"
              >
                <ul className='list-none flex flex-col gap-1'>
                  {primaryNavLinks.map((link) => {
                    const Icon = navIcons[link.id];
                    return (
                      <li key={link.id} role="menuitem">
                        <a
                          href={`/${link.id}`}
                          onClick={(e) => { e.preventDefault(); handleNavClick(e, link.id); setToggle(false); }}
                          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-inter font-medium transition-all duration-200 ${
                            Active === link.id
                              ? 'text-white-100 bg-accent-purple/15 border border-accent-purple/20'
                              : 'text-secondary hover:text-white-100 hover:bg-glass-hover'
                          }`}
                        >
                          {Icon && <Icon className='w-4 h-4' />}
                          <span>{link.title}</span>
                        </a>
                      </li>
                    );
                  })}
                  
                  <li className='border-t border-glass-border my-2'></li>
                  
                  {secondaryNavLinks.map((link) => {
                    const Icon = navIcons[link.id];
                    return (
                      <li key={link.id} role="menuitem">
                        <a
                          href={`/${link.id}`}
                          onClick={(e) => { e.preventDefault(); handleNavClick(e, link.id); setToggle(false); }}
                          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-inter font-medium transition-all duration-200 ${
                            Active === link.id
                              ? 'text-white-100 bg-accent-purple/15 border border-accent-purple/20'
                              : 'text-secondary hover:text-white-100 hover:bg-glass-hover'
                          }`}
                        >
                          {Icon && <Icon className='w-4 h-4' />}
                          <span>{link.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Hire Me Modal */}
      <HireMe isOpen={showHireMe} onClose={() => setShowHireMe(false)} />
    </nav>
  )
}

export default Navbar