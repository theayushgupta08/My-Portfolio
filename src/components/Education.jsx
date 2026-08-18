import { motion } from 'framer-motion';
import { styles } from "../styles";
import { education } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant, fadeIn } from "../utils/motion";

const EducationCard = ({ education: edu, index }) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.2, 0.75)}
      className="group"
    >
      <div className="glass-card glass-card-hover p-6 transition-all duration-500 hover:-translate-y-2">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 mr-3">
            <h3 className="text-white-100 text-lg font-sora font-bold mb-1 group-hover:text-accent-purple transition-colors duration-300">
              {edu.title}
            </h3>
            <a href={edu.link} target="_blank" rel="noopener noreferrer" className="text-secondary text-sm font-inter hover:text-accent-cyan transition-colors">
              {edu.institution}
            </a>
          </div>
          
          <div className="relative w-12 h-12 rounded-xl bg-glass-surface border border-glass-border flex items-center justify-center flex-shrink-0 group-hover:border-accent-purple/30 transition-colors">
            <a href={edu.link} target="_blank" rel="noopener noreferrer">
              <img src={edu.icon} alt={edu.institution} className="w-8 h-8 object-contain" />
            </a>
          </div>
        </div>

        {/* Date badge */}
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent-purple/10 border border-accent-purple/20 mb-4">
          <span className="text-accent-purple text-xs font-mono font-medium">{edu.date}</span>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-secondary mb-2">
            <span className='font-inter'>Academic Progress</span>
            <span className="text-accent-purple font-mono font-medium">
              {edu.points[0].includes("CGPA") ? edu.points[0].split(":")[1].trim() : edu.points[0].split(":")[1].trim()}
            </span>
          </div>
          <div className="w-full bg-glass-surface rounded-full h-1.5 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: edu.points[0].includes("CGPA") ?
                (parseFloat(edu.points[0].split(":")[1].trim().split("/")[0]) / 10 * 100) + "%" :
                (parseFloat(edu.points[0].split(":")[1].trim().split("%")[0]) / 100 * 100) + "%"
              }}
              transition={{ duration: 1.5, delay: index * 0.2 }}
            />
          </div>
        </div>

        {/* Key points */}
        <div className="space-y-2">
          {edu.points.slice(1).map((point, pointIndex) => (
            <div key={pointIndex} className="flex items-start">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-purple/40 mt-1.5 mr-2 flex-shrink-0"></span>
              <p className="text-secondary text-xs font-inter leading-relaxed">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Education = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My Academic Journey</p>
        <h2 className={styles.sectionHeadText}>Education<span className='gradient-text'>.</span></h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 max-w-7xl mx-auto">
        {education.map((edu, index) => (
          <EducationCard key={`${edu.title}-${edu.date}`} education={edu} index={index} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Education, 'education');