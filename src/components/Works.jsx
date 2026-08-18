import { styles } from '../styles';
import { github } from '../assets';
import { SectionWrapper } from '../hoc';
import { motion } from 'framer-motion';
import { projects } from '../constants';
import { fadeIn, textVariant, staggerContainer } from '../utils/motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';


const ProjectCard = ({ index, name, description, tags, image, source_code_link, demo_link }) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.3, 0.75)}>
      <div className="glass-card glass-card-hover w-[320px] h-[500px] flex flex-col transition-all duration-500 hover:-translate-y-2 overflow-hidden group">
        {/* Image */}
        <div className='relative w-full h-48 flex-shrink-0 overflow-hidden'>
          <img src={image} alt={name} className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110' />
          <div className='absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent'></div>
          <div className='absolute inset-0 flex justify-end gap-2 m-3'>
            {demo_link && (
              <div 
                onClick={() => window.open(demo_link, "_blank")}
                className='w-10 h-10 rounded-xl bg-glass-surface backdrop-blur-md border border-glass-border cursor-pointer flex justify-center items-center hover:bg-accent-purple/20 hover:border-accent-purple/30 transition-all duration-300'
                title="Live Demo"
              >
                <ExternalLink className='w-4 h-4 text-white-100' />
              </div>
            )}
            <div 
              onClick={() => window.open(source_code_link, "_blank")}
              className='w-10 h-10 rounded-xl bg-glass-surface backdrop-blur-md border border-glass-border cursor-pointer flex justify-center items-center hover:bg-accent-purple/20 hover:border-accent-purple/30 transition-all duration-300'
              title="Source Code"
            >
              <img src={github} alt="github" className='w-4 h-4 object-contain' />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className='p-5 flex-1 flex flex-col'>
          <h3 className='text-white-100 font-sora font-bold text-[18px] mb-2 line-clamp-2'>{name}</h3>
          <p className="text-sm text-secondary font-inter flex-1 line-clamp-3 leading-relaxed">{description}</p>
          <div className='flex flex-wrap gap-2 mt-4 pt-3 border-t border-glass-border'>
            {tags.map((tag) => (
              <span key={tag.name} className='text-xs font-mono px-2 py-1 rounded-md bg-glass-surface border border-glass-border text-secondary'>
                #{tag.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const Works = () => {
  const containerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [visibleCards, setVisibleCards] = useState(1);
  const cardRef = useRef(null);

  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth;
      if (width >= 1280) setVisibleCards(3);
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
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className='w-full relative'
    >
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My Work</p>
        <h2 className={styles.sectionHeadText}>Projects<span className='gradient-text'>.</span></h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary font-inter text-[17px] max-w-3xl leading-[30px]'>
          Following projects showcases my skills and experience through real-world examples of my work. Each project is briefly described with links to code repositories.
        </motion.p>
      </div>

      <div className='relative w-full mt-16'>
        <button
          onClick={() => scroll('left')}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-xl glass-card flex items-center justify-center transition-all duration-300 hover:bg-accent-purple/15 hover:border-accent-purple/30 ${!canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          aria-label='Previous projects'
          disabled={!canScrollLeft}
        >
          <ChevronLeft className='w-5 h-5 md:w-6 md:h-6 text-white-100' />
        </button>
        
        <div 
          ref={containerRef}
          className='flex overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory'
          style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
        >
          <div className='flex gap-6'>
            {projects.map((project, index) => (
              <div key={`project-${index}`} ref={index === 0 ? cardRef : null} className='flex-shrink-0 snap-start'>
                <ProjectCard index={index} {...project} />
              </div>
            ))}
          </div>
        </div>
        
        <button
          onClick={() => scroll('right')}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-xl glass-card flex items-center justify-center transition-all duration-300 hover:bg-accent-purple/15 hover:border-accent-purple/30 ${!canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          aria-label='Next projects'
          disabled={!canScrollRight}
        >
          <ChevronRight className='w-5 h-5 md:w-6 md:h-6 text-white-100' />
        </button>
      </div>
    </motion.div>
  )
}

export default SectionWrapper(Works, "projects");