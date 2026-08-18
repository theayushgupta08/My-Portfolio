import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { awards } from '../constants';
import { fadeIn, textVariant, staggerContainer } from '../utils/motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const AwardCard = ({ index, award }) => {
  return (
    <motion.div
      variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
      className='w-[300px] h-[440px] flex flex-col glass-card glass-card-hover overflow-hidden transition-all duration-500 hover:-translate-y-2 group'
    >
      {award.image && (
        <div className='overflow-hidden h-44 flex-shrink-0 relative'>
          <img src={award.image} className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110' alt={award.title} />
          <div className='absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent'></div>
          {/* Trophy badge */}
          <div className='absolute top-3 right-3 w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 backdrop-blur-sm flex items-center justify-center'>
            <span className='text-sm'>🏆</span>
          </div>
        </div>
      )}
      
      <div className='p-5 flex-1 flex flex-col'>
        <div className='flex justify-between items-start mb-3'>
          <div className='flex-1 min-w-0 mr-2'>
            <h3 className='text-white-100 font-sora font-bold text-[15px] truncate' title={award.title}>{award.title}</h3>
            <p className='text-secondary text-[13px] font-inter truncate' title={award.issuer}>{award.issuer}</p>
          </div>
          <span className='text-xs font-mono text-amber-400 px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 whitespace-nowrap'>{award.date}</span>
        </div>
        
        <p className='text-secondary text-xs font-inter line-clamp-3 mb-4 flex-1 leading-relaxed'>
          {award.description || 'Click below to view award details.'}
        </p>

        <a
          href={award.link}
          target='_blank'
          rel='noopener noreferrer'
          className='group/btn relative inline-flex items-center justify-center px-5 py-2.5 overflow-hidden font-inter font-semibold text-sm text-white rounded-xl transition-all duration-300 hover:scale-[1.02]'
        >
          <div className='absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl'></div>
          <div className='absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl opacity-0 group-hover/btn:opacity-100 blur-lg transition-opacity duration-300'></div>
          <span className='relative z-10 flex items-center gap-2'>
            View Award
            <svg className='w-4 h-4 transition-transform group-hover/btn:translate-x-1' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M14 5l7 7m0 0l-7 7m7-7H3' />
            </svg>
          </span>
        </a>
      </div>
    </motion.div>
  );
};

const Awards = () => {
  const containerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [visibleCards, setVisibleCards] = useState(1);
  const cardRef = useRef(null);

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

  return (
    <motion.div
      variants={staggerContainer()}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.25 }}
      className='w-full relative'
    >
      <motion.div variants={textVariant()} className='mb-12'>
        <p className={styles.sectionSubText}>My Achievements</p>
        <h2 className={styles.sectionHeadText}>Honors & Awards<span className='gradient-text'>.</span></h2>
      </motion.div>
      
      <div className='relative w-full'>
        <button
          onClick={() => scroll('left')}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-xl glass-card flex items-center justify-center transition-all duration-300 hover:bg-amber-500/15 ${!canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          aria-label='Previous awards'
          disabled={!canScrollLeft}
        >
          <ChevronLeft className='w-5 h-5 md:w-6 md:h-6 text-white-100' />
        </button>
        
        <div ref={containerRef} className='flex overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory' style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          <div className='flex gap-6'>
            {awards.map((award, index) => (
              <div key={`award-${index}`} ref={index === 0 ? cardRef : null} className='flex-shrink-0 snap-start'>
                <AwardCard index={index} award={award} />
              </div>
            ))}
          </div>
        </div>
        
        <button
          onClick={() => scroll('right')}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-xl glass-card flex items-center justify-center transition-all duration-300 hover:bg-amber-500/15 ${!canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          aria-label='Next awards'
          disabled={!canScrollRight}
        >
          <ChevronRight className='w-5 h-5 md:w-6 md:h-6 text-white-100' />
        </button>
      </div>
    </motion.div>
  );
};

export default SectionWrapper(Awards, "awards");