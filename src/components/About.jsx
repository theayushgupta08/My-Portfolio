import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { services } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';


const ServiceCard = ({ index, title, icon }) => {
  return (
    <motion.div
      variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
      className='group relative xs:w-[220px] w-full'
    >
      <div className='glass-card glass-card-hover p-6 min-h-[200px] flex flex-col justify-center items-center gap-4 transition-all duration-500 hover:-translate-y-2'>
        {/* Icon with glow */}
        <div className='relative'>
          <div className='absolute inset-0 bg-accent-purple/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
          <img src={icon} alt={title} className='w-14 h-14 object-contain relative z-10 group-hover:scale-110 transition-transform duration-300' />
        </div>
        <h3 className='text-white-100 text-[16px] font-sora font-bold text-center'>{title}</h3>
      </div>
    </motion.div>
  )
}


const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview<span className='gradient-text'>.</span></h2>
      </motion.div>

      <motion.p variants={fadeIn("", "", 0.1, 1)} className='mt-4 text-secondary font-inter text-[17px] max-w-3xl leading-[30px]'>
        I'm a skilled Software Development Engineer with experience in TypeScript, JavaScript, Python, Data Science. I have expertise in frameworks like React, Node.js, Next.js, Django and Three.js. I am quick learner and collaborate closely with clients to create efficient, scalable, and user-friendly solutions that solve real-world problems. Let's work together to bring your ideas to life!
      </motion.p>

      <div className='mt-16 flex flex-wrap justify-center gap-8'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  )
}

export default SectionWrapper(About, "about");