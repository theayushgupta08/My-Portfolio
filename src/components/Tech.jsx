import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { motion } from "framer-motion";
import { textVariant, fadeIn } from "../utils/motion";
import { styles } from "../styles";

const TechCard = ({ name, icon, index }) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.08, 0.5)}
      className='group'
    >
      <div className='glass-card glass-card-hover w-24 h-24 sm:w-28 sm:h-28 flex flex-col items-center justify-center gap-2 p-3 transition-all duration-300 hover:-translate-y-2'>
        <div className='relative'>
          <div className='absolute inset-0 bg-accent-purple/15 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
          <img 
            src={icon} 
            alt={name} 
            className='w-10 h-10 sm:w-12 sm:h-12 object-contain relative z-10 group-hover:scale-110 transition-transform duration-300' 
          />
        </div>
        <p className='text-secondary text-[10px] sm:text-xs font-inter font-medium text-center group-hover:text-white-100 transition-colors leading-tight'>{name}</p>
      </div>
    </motion.div>
  );
};

const Tech = () => {
  return (
    <div className="flex flex-col">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I know</p>
        <h2 className={styles.sectionHeadText}>Technology<span className='gradient-text'>.</span></h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-3 text-secondary font-inter text-[17px] max-w-3xl leading-[30px] mb-12'
      >
        Technologies and tools I work with to build production-ready applications.
      </motion.p>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
        {technologies.map((technology, index) => (
          <TechCard key={technology.name} {...technology} index={index} />
        ))}
      </div>
    </div>
  )
}

export default SectionWrapper(Tech, "tech");