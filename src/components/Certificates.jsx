import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { certificates } from '../constants';
import { fadeIn, textVariant, staggerContainer } from '../utils/motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

const CertificateCard = ({ index, cert, onImageClick }) => {
  return (
    <motion.div
      variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
      className='w-[300px] h-[420px] flex flex-col glass-card glass-card-hover overflow-hidden transition-all duration-500 hover:-translate-y-2 group'
    >
      {cert.image && (
        <div 
          className='overflow-hidden h-44 flex-shrink-0 relative cursor-pointer'
          onClick={() => onImageClick(cert.image, cert.title)}
        >
          <img src={cert.image} className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110' alt={cert.title} />
          <div className='absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent'></div>
          <div className='absolute inset-0 bg-accent-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center'>
            <ZoomIn className='w-8 h-8 text-white-100' />
          </div>
        </div>
      )}
      
      <div className='p-5 flex-1 flex flex-col'>
        <div className='flex justify-between items-start mb-3'>
          <div className='flex-1 min-w-0 mr-2'>
            <h3 className='text-white-100 font-sora font-bold text-[15px] truncate' title={cert.title}>{cert.title}</h3>
            <p className='text-secondary text-[13px] font-inter truncate' title={cert.issuer}>{cert.issuer}</p>
          </div>
          <span className='text-xs font-mono text-accent-purple px-2 py-1 rounded-lg bg-accent-purple/10 border border-accent-purple/20 whitespace-nowrap'>{cert.date}</span>
        </div>
        
        <p className='text-secondary text-xs font-inter line-clamp-2 mb-4 flex-1 leading-relaxed'>
          {cert.description || 'Click below to view certificate details.'}
        </p>

        <a
          href={cert.link}
          target='_blank'
          rel='noopener noreferrer'
          className='group/btn relative inline-flex items-center justify-center px-5 py-2.5 overflow-hidden font-inter font-semibold text-sm text-white rounded-xl transition-all duration-300 hover:scale-[1.02]'
        >
          <div className='absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-xl'></div>
          <div className='absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-xl opacity-0 group-hover/btn:opacity-100 blur-lg transition-opacity duration-300'></div>
          <span className='relative z-10 flex items-center gap-2'>
            View Certificate
            <svg className='w-4 h-4 transition-transform group-hover/btn:translate-x-1' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M14 5l7 7m0 0l-7 7m7-7H3' />
            </svg>
          </span>
        </a>
      </div>
    </motion.div>
  );
};

const Certificates = () => {
  const containerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [visibleCards, setVisibleCards] = useState(1);
  const cardRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState({ isOpen: false, image: null, title: '' });

  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth;
      if (width >= 1280) setVisibleCards(4);
      else if (width >= 1024) setVisibleCards(3);
      else if (width >= 768) setVisibleCards(2);
      else setVisibleCards(1);
    };
    updateVisibleCards();
    window.addEventListener('resize', updateVisibleCards);
    return () => window.removeEventListener('resize', updateVisibleCards);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const checkScroll = () => {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth - 1);
    };
    checkScroll();
    container.addEventListener('scroll', checkScroll);
    return () => container.removeEventListener('scroll', checkScroll);
  }, [visibleCards]);

  const scroll = (direction) => {
    if (!containerRef.current || !cardRef.current) return;
    const container = containerRef.current;
    const cardWidth = cardRef.current.offsetWidth + 24;
    const scrollAmount = cardWidth * (direction === 'left' ? -visibleCards : visibleCards);
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleImageClick = (image, title) => { setSelectedImage({ isOpen: true, image, title }); };
  const closeImageModal = () => { setSelectedImage({ isOpen: false, image: null, title: '' }); };

  useEffect(() => {
    const handleEscape = (e) => { if (e.key === 'Escape' && selectedImage.isOpen) closeImageModal(); };
    if (selectedImage.isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage.isOpen]);

  return (
    <motion.div
      variants={staggerContainer()}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.25 }}
      className='w-full relative'
    >
      <motion.div variants={textVariant()} className='mb-12'>
        <p className={styles.sectionSubText}>My Technical Expertise</p>
        <h2 className={styles.sectionHeadText}>Certificates<span className='gradient-text'>.</span></h2>
      </motion.div>
      
      <div className='relative w-full'>
        <button
          onClick={() => scroll('left')}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-xl glass-card flex items-center justify-center transition-all duration-300 hover:bg-accent-purple/15 ${!canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          aria-label='Previous certificates'
          disabled={!canScrollLeft}
        >
          <ChevronLeft className='w-5 h-5 md:w-6 md:h-6 text-white-100' />
        </button>
        
        <div ref={containerRef} className='flex overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory' style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          <div className='flex gap-6'>
            {certificates.map((cert, index) => (
              <div key={`cert-${index}`} ref={index === 0 ? cardRef : null} className='flex-shrink-0 snap-start'>
                <CertificateCard index={index} cert={cert} onImageClick={handleImageClick} />
              </div>
            ))}
          </div>
        </div>
        
        <button
          onClick={() => scroll('right')}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-xl glass-card flex items-center justify-center transition-all duration-300 hover:bg-accent-purple/15 ${!canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          aria-label='Next certificates'
          disabled={!canScrollRight}
        >
          <ChevronRight className='w-5 h-5 md:w-6 md:h-6 text-white-100' />
        </button>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImageModal}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[9999] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] w-full"
            >
              <div className="glass-card overflow-hidden shadow-glass">
                {selectedImage.title && (
                  <div className="px-6 py-4 bg-accent-purple/10 border-b border-glass-border flex items-center justify-between">
                    <h3 className="text-white-100 font-sora font-bold text-lg">{selectedImage.title}</h3>
                    <button onClick={closeImageModal} className="p-2 rounded-lg hover:bg-glass-hover transition-colors" aria-label="Close image">
                      <X className="w-5 h-5 text-white-100" />
                    </button>
                  </div>
                )}
                <div className="overflow-auto max-h-[calc(90vh-80px)] scrollbar-hide">
                  <img src={selectedImage.image} alt={selectedImage.title} className="w-full h-auto object-contain" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SectionWrapper(Certificates, "certificates");