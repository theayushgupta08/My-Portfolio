import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { styles } from '../styles';
import { EarthCanvas } from './canvas';
import { SectionWrapper } from '../hoc';
import { slideIn, fadeIn } from '../utils/motion';
import AlertDialog from './AlertDialog';
import { Send } from 'lucide-react';

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ isOpen: false, type: 'success', title: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.send(
      "service_hxty45a",
      "template_jqf4zhx",
      {
        from_name: form.name,
        to_name: 'Ayush Gupta',
        from_email: form.email,
        to_email: 'ayushkumarshaw980@gmail.com',
        message: form.message,
      },
      "UWKeBqUDXONVOQ_hu"
    ).then(
      () => {
        setLoading(false);
        setAlert({ isOpen: true, type: 'success', title: 'Success!', message: 'Thank you! I will get back to you as soon as possible.' });
        setForm({ name: '', email: '', message: '' });
      },
      (error) => {
        setLoading(false);
        console.log(error);
        setAlert({ isOpen: true, type: 'error', title: 'Error', message: 'Something went wrong! Please try again later.' });
      }
    )
  }

  return (
    <div className='xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden'>
      <motion.div
        variants={slideIn('left', 'tween', 0.2, 1)}
        className='flex-[0.75] glass-card p-8 md:p-10'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={`${styles.sectionHeadText} mb-8`}>Contact<span className='gradient-text'>.</span></h3>

        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
          <label className='flex flex-col gap-2'>
            <span className='text-white-100 font-inter font-medium text-sm'>Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className='bg-primary/50 py-3.5 px-5 placeholder:text-secondary/40 text-white-100 rounded-xl outline-none border border-glass-border focus:border-accent-purple/50 transition-all duration-300 font-inter focus:ring-2 focus:ring-accent-purple/10'
            />
          </label>

          <label className='flex flex-col gap-2'>
            <span className='text-white-100 font-inter font-medium text-sm'>Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email?"
              className='bg-primary/50 py-3.5 px-5 placeholder:text-secondary/40 text-white-100 rounded-xl outline-none border border-glass-border focus:border-accent-purple/50 transition-all duration-300 font-inter focus:ring-2 focus:ring-accent-purple/10'
            />
          </label>

          <label className='flex flex-col gap-2'>
            <span className='text-white-100 font-inter font-medium text-sm'>Your Message</span>
            <textarea
              rows="6"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What do you want to say?"
              className='bg-primary/50 py-3.5 px-5 placeholder:text-secondary/40 text-white-100 rounded-xl outline-none border border-glass-border focus:border-accent-purple/50 transition-all duration-300 font-inter resize-none focus:ring-2 focus:ring-accent-purple/10'
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className='group relative flex items-center justify-center gap-2 py-3.5 px-8 rounded-xl font-inter font-semibold text-sm text-white overflow-hidden transition-all duration-300 hover:scale-[1.02] disabled:opacity-50'
          >
            <div className='absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-xl'></div>
            <div className='absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300'></div>
            {loading ? (
              <span className='relative z-10 flex items-center gap-2'>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Sending...
              </span>
            ) : (
              <span className='relative z-10 flex items-center gap-2'>
                <Send className='w-4 h-4' />
                Send Message
              </span>
            )}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn('right', 'tween', 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
      >
        <EarthCanvas />
      </motion.div>

      <AlertDialog
        isOpen={alert.isOpen}
        onClose={() => setAlert({ ...alert, isOpen: false })}
        type={alert.type}
        title={alert.title}
        message={alert.message}
        duration={alert.type === 'success' ? 3000 : 4000}
      />
    </div>
  )
}

export default SectionWrapper(Contact, "contact");