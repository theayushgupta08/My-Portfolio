import { motion } from 'framer-motion';
import { socialLinksicons } from '../constants';
import { fadeIn } from '../utils/motion';
import ayush from '../assets/ayush.png';

const Hero = () => {
  return (
    <section className='hero-section relative w-full min-h-screen flex items-center justify-center px-4 sm:px-8 pt-24 pb-10 md:py-20 overflow-hidden ambient-bg dot-grid'>
      {/* Ambient glow orbs */}
      <div className='absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px] animate-glow-pulse'></div>
      <div className='absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-cyan/8 rounded-full blur-[100px] animate-glow-pulse' style={{ animationDelay: '1.5s' }}></div>

      <div className='lg:ml-20 mt-10 hero-content container mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10'>
        {/* Left side - Content */}
        <motion.div 
          className='text-center md:text-left order-2 md:order-1 flex-1'
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className='mb-8'>
            {/* Mono label */}
            <motion.p
              className='font-mono text-accent-purple text-sm tracking-[0.3em] uppercase mb-4'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Software Engineer
            </motion.p>

            <h1 className='font-sora text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white-100 mb-6 leading-tight'>
              Hi, I'm{' '}
              <span className='gradient-text'>Ayush</span>
            </h1>

            <p className='font-inter text-base sm:text-lg text-secondary max-w-xl leading-relaxed'>
              I build scalable software, explore data, and share knowledge. Specializing in full-stack development, machine learning, and creating content that inspires.
            </p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            className='flex flex-wrap justify-center md:justify-start gap-4 mb-10'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className='group relative px-7 py-3.5 rounded-xl font-inter font-semibold text-sm text-white overflow-hidden transition-all duration-300 hover:scale-105'
            >
              <div className='absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-xl'></div>
              <div className='absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300'></div>
              <span className='relative z-10'>View My Work</span>
            </a>
            <a
              href="/Ayush_Gupta.pdf"
              download="Ayush_Gupta.pdf"
              className='group px-7 py-3.5 rounded-xl font-inter font-semibold text-sm text-white-100 border border-glass-border hover:border-accent-purple/40 bg-glass-surface hover:bg-glass-hover transition-all duration-300 hover:scale-105 backdrop-blur-sm'
            >
              Download Resume
            </a>
          </motion.div>
          
          {/* Social links */}
          <motion.div 
            className='flex flex-wrap justify-center md:justify-start gap-3'
            variants={fadeIn("up", "spring", 0.6, 0.75)}
            initial="hidden"
            animate="show"
          >
            {socialLinksicons.map((socialLink, index) => (
              <motion.a
                key={index}
                href={socialLink.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card glass-card-hover transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <img 
                  src={socialLink.icon} 
                  alt={socialLink.alt} 
                  className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" 
                />
                <span className="text-secondary group-hover:text-white-100 font-inter font-medium text-sm hidden sm:inline-block transition-colors">
                  {socialLink.alt}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side - Editorial Image */}
        <motion.div 
          className='relative order-1 md:order-2 mb-10 md:mb-0 flex-1 flex justify-center'
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        >
          <div className='relative w-64 h-80 sm:w-72 sm:h-[360px] md:w-80 md:h-[400px] lg:w-[340px] lg:h-[440px]'>
            {/* Glow effect behind image */}
            <div className='absolute inset-0 bg-gradient-to-br from-accent-purple/25 to-accent-cyan/15 rounded-2xl blur-3xl animate-glow-pulse scale-110'></div>
            
            {/* Image container — editorial rectangular crop */}
            <div className='relative w-full h-full rounded-2xl overflow-hidden border border-glass-border shadow-glass group'>
              <img
                src={ayush}
                alt="Ayush Gupta"
                className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
              />
              {/* Subtle gradient overlay at bottom */}
              <div className='absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent'></div>
            </div>
            
            {/* Decorative border accent */}
            <div className='absolute -bottom-3 -right-3 w-full h-full rounded-2xl border border-accent-purple/20 -z-10'></div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <div className='hidden md:block absolute bottom-10 left-1/2 transform -translate-x-1/2'>
        <a 
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <div className='w-8 h-14 rounded-3xl border border-glass-border flex justify-center items-start p-2 hover:border-accent-purple/30 transition-colors'>
            <motion.div 
              className='w-2 h-3 rounded-full bg-accent-purple'
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: 'loop' }}
            />
          </div>
        </a>
      </div>
    </section>
  )
}

export default Hero;