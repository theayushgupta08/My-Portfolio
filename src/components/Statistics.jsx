import { motion } from 'framer-motion';
import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { textVariant, fadeIn, staggerContainer } from '../utils/motion';
import { useState, useEffect } from 'react';
import { github, leetcode, linkedin } from '../assets';

const StatCard = ({ icon, label, value, subtext, link, index }) => {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      variants={fadeIn("up", "spring", index * 0.1, 0.75)}
      className="group glass-card glass-card-hover p-6 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
      whileHover={{ scale: 1.03 }}
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 w-14 h-14 rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-cyan/20 border border-glass-border flex items-center justify-center group-hover:border-accent-purple/30 transition-all duration-300">
          <img src={icon} alt={label} className="w-7 h-7 object-contain" />
        </div>
        <h3 className="text-white-100 text-2xl font-sora font-bold mb-1 gradient-text">{value}</h3>
        <p className="text-secondary text-sm font-inter font-medium mb-1">{label}</p>
        {subtext && <p className="text-secondary/50 text-xs font-inter">{subtext}</p>}
      </div>
    </motion.a>
  );
};

const Statistics = () => {
  const [githubStats, setGithubStats] = useState({
    repos: 'Loading...',
    contributions: 'Loading...',
    followers: 'Loading...'
  });

  useEffect(() => {
    const fetchGitHubStats = async () => {
      try {
        const response = await fetch('https://api.github.com/users/theayushgupta08');
        if (response.ok) {
          const data = await response.json();
          setGithubStats({
            repos: data.public_repos || '20+',
            contributions: '500+',
            followers: data.followers || '50+'
          });
        }
      } catch (error) {
        console.error('Error fetching GitHub stats:', error);
        setGithubStats({ repos: '20+', contributions: '500+', followers: '50+' });
      }
    };

    fetchGitHubStats();
  }, []);

  const stats = [
    { icon: github, label: 'GitHub Repos', value: githubStats.repos, subtext: 'Open Source', link: 'https://github.com/theayushgupta08' },
    { icon: github, label: 'Contributions', value: githubStats.contributions, subtext: 'This Year', link: 'https://github.com/theayushgupta08' },
    { icon: github, label: 'Followers', value: githubStats.followers, subtext: 'Growing Community', link: 'https://github.com/theayushgupta08' },
    { icon: leetcode, label: 'LeetCode', value: '100+', subtext: 'Problems Solved', link: 'https://leetcode.com/u/theayushgupta08/' },
    { icon: linkedin, label: 'Connections', value: '500+', subtext: 'Professional Network', link: 'https://linkedin.com/in/theayushgupta08' },
    { icon: github, label: 'Projects', value: '15+', subtext: 'Completed', link: 'https://github.com/theayushgupta08' },
  ];

  return (
    <motion.div
      variants={staggerContainer()}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="w-full"
    >
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My Achievements</p>
        <h2 className={styles.sectionHeadText}>Statistics<span className='gradient-text'>.</span></h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-3 text-secondary font-inter text-[17px] max-w-3xl leading-[30px] mb-12"
      >
        Metrics that showcase my journey in software development, problem-solving, and community engagement.
      </motion.p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, index) => (
          <StatCard key={index} index={index} {...stat} />
        ))}
      </div>
    </motion.div>
  );
};

export default SectionWrapper(Statistics, "statistics");
