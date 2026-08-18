import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component"
import { motion } from 'framer-motion';
import 'react-vertical-timeline-component/style.min.css';
import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => (
  <VerticalTimelineElement
    contentStyle={{ background: "#111118", color: '#f1f1f6', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
    contentArrowStyle={{ borderRight: '7px solid rgba(255,255,255,0.06)' }}
    date={experience.date}
    iconStyle={{ background: experience.iconBg, boxShadow: '0 0 20px rgba(124, 58, 237, 0.2)' }}
    icon={
      <div className="flex justify-center items-center w-full h-full">
        <a href={experience.link} target="_blank" rel="noopener noreferrer" className="flex justify-center items-center w-[60%] h-[60%] transition-transform duration-300 transform hover:scale-150">
          <img src={experience.icon} alt={experience.company_name} className="w-full h-full object-contain" />
        </a>
      </div>
    }>
    <div>
      <h3 className="text-white-100 text-[22px] font-sora font-bold">{experience.title}</h3>
      <p className="text-accent-purple text-[15px] font-inter font-semibold" style={{ margin: 0 }}>{experience.company_name}</p>
    </div>
    <ul className="mt-5 list-none ml-0 space-y-3">
      {experience.points.map((point, index) => (
        <li key={`experience-point-${index}`}
          className="text-secondary text-[14px] font-inter pl-4 tracking-wider relative before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent-purple/50">
          {point}
        </li>
      ))}
    </ul>
  </VerticalTimelineElement>
)

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I have done so far</p>
        <h2 className={styles.sectionHeadText}>Work Experience<span className='gradient-text'>.</span></h2>
      </motion.div>
      
      <div className="mt-20 flex flex-col">
        <VerticalTimeline lineColor="rgba(124, 58, 237, 0.15)">
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} experience={experience} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  )
}

export default SectionWrapper(Experience, 'work')