import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { X, Send, User, Phone, Mail, Briefcase, FileText } from 'lucide-react';
import AlertDialog from './AlertDialog';

const HireMe = ({ isOpen, onClose }) => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: '',
    contact: '',
    email: '',
    natureOfWork: '',
    workDescription: ''
  });

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ isOpen: false, type: 'success', title: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send email using EmailJS
      await emailjs.send(
        "service_hxty45a",
        "template_jqf4zhx",
        {
          from_name: form.name,
          to_name: 'Ayush Gupta',
          from_email: form.email,
          to_email: 'ayushkumarshaw980@gmail.com',
          message: `Hire Me Request Details:\n\nName: ${form.name}\nContact: ${form.contact}\nEmail: ${form.email}\nNature of Work: ${form.natureOfWork}\nWork Description: ${form.workDescription}`
        },
        "UWKeBqUDXONVOQ_hu"
      );

      setLoading(false);
      
      // Reset form
      setForm({
        name: '',
        contact: '',
        email: '',
        natureOfWork: '',
        workDescription: ''
      });

      // Close modal immediately
      onClose();

      // Show success message
      setAlert({
        isOpen: true,
        type: 'success',
        title: 'Success!',
        message: 'Thank you! Your details have been sent. Opening my Freelancer profile...'
      });

      // Open freelance profile in new tab
      window.open('https://www.freelancer.in/u/theayushgupta08', '_blank');

    } catch (error) {
      setLoading(false);
      console.log(error);
      setAlert({
        isOpen: true,
        type: 'error',
        title: 'Error',
        message: 'Something went wrong! Please try again later.'
      });
    }
  };

  // Close side panel on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
      document.body.classList.add('hireme-open');
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
      document.body.classList.remove('hireme-open');
    };
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9999] flex justify-end"
          >
            {/* Side Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-elevated shadow-[-20px_0_60px_rgba(0,0,0,0.5)] w-full max-w-md h-full overflow-y-auto border-l border-glass-border scrollbar-hide flex flex-col"
            >
              {/* Header */}
              <div className="sticky top-0 bg-elevated/90 backdrop-blur-md border-b border-glass-border px-6 py-5 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-2xl font-sora font-bold text-white-100">Hire Me</h2>
                  <p className="text-sm font-inter text-secondary mt-1">Fill in your details to connect</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-glass-surface hover:bg-glass-hover transition-colors border border-transparent hover:border-glass-border"
                  aria-label="Close panel"
                >
                  <X className="w-5 h-5 text-white-100" />
                </button>
              </div>

              {/* Form */}
              <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-5 flex-1">
                {/* Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-white-100 font-inter font-medium mb-2 flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-accent-cyan" />
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="bg-primary/50 py-3.5 px-4 placeholder:text-secondary/50 text-white-100 rounded-xl outline-none border border-glass-border focus:border-accent-purple/50 transition-all font-inter text-sm focus:ring-2 focus:ring-accent-purple/10"
                  />
                </div>

                {/* Contact */}
                <div className="flex flex-col">
                  <label htmlFor="contact" className="text-white-100 font-inter font-medium mb-2 flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-accent-cyan" />
                    Contact Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    type="tel"
                    value={form.contact}
                    onChange={handleChange}
                    placeholder="Enter your contact number"
                    required
                    className="bg-primary/50 py-3.5 px-4 placeholder:text-secondary/50 text-white-100 rounded-xl outline-none border border-glass-border focus:border-accent-purple/50 transition-all font-inter text-sm focus:ring-2 focus:ring-accent-purple/10"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-white-100 font-inter font-medium mb-2 flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-accent-cyan" />
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                    className="bg-primary/50 py-3.5 px-4 placeholder:text-secondary/50 text-white-100 rounded-xl outline-none border border-glass-border focus:border-accent-purple/50 transition-all font-inter text-sm focus:ring-2 focus:ring-accent-purple/10"
                  />
                </div>

                {/* Nature of Work */}
                <div className="flex flex-col">
                  <label htmlFor="natureOfWork" className="text-white-100 font-inter font-medium mb-2 flex items-center gap-2 text-sm">
                    <Briefcase className="w-4 h-4 text-accent-cyan" />
                    Nature of Work <span className="text-red-400">*</span>
                  </label>
                  <select
                    id="natureOfWork"
                    name="natureOfWork"
                    value={form.natureOfWork}
                    onChange={handleChange}
                    required
                    className="bg-primary/50 py-3.5 px-4 text-white-100 rounded-xl outline-none border border-glass-border focus:border-accent-purple/50 transition-all font-inter text-sm focus:ring-2 focus:ring-accent-purple/10 appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%238b8b9e' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
                  >
                    <option value="" className="bg-elevated text-secondary">Select nature of work</option>
                    <option value="Web Development" className="bg-elevated text-white-100">Web Development</option>
                    <option value="Mobile App Development" className="bg-elevated text-white-100">Mobile App Development</option>
                    <option value="Full Stack Development" className="bg-elevated text-white-100">Full Stack Development</option>
                    <option value="Data Analysis" className="bg-elevated text-white-100">Data Analysis</option>
                    <option value="Machine Learning" className="bg-elevated text-white-100">Machine Learning</option>
                    <option value="UI/UX Design" className="bg-elevated text-white-100">UI/UX Design</option>
                    <option value="Other" className="bg-elevated text-white-100">Other</option>
                  </select>
                </div>

                {/* Work Description */}
                <div className="flex flex-col flex-1">
                  <label htmlFor="workDescription" className="text-white-100 font-inter font-medium mb-2 flex items-center gap-2 text-sm">
                    <FileText className="w-4 h-4 text-accent-cyan" />
                    Work Description <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="workDescription"
                    name="workDescription"
                    rows={5}
                    value={form.workDescription}
                    onChange={handleChange}
                    placeholder="Describe your project requirements, timeline, and any specific details..."
                    required
                    className="bg-primary/50 py-3.5 px-4 placeholder:text-secondary/50 text-white-100 rounded-xl outline-none border border-glass-border focus:border-accent-purple/50 transition-all font-inter text-sm resize-none focus:ring-2 focus:ring-accent-purple/10 flex-1"
                  />
                </div>
              </form>

              {/* Footer Actions */}
              <div className="p-6 border-t border-glass-border bg-elevated/90 mt-auto">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-3.5 px-6 rounded-xl border border-glass-border bg-glass-surface text-white-100 font-inter font-semibold hover:bg-glass-hover transition-all duration-300 text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-inter font-semibold text-sm text-white overflow-hidden transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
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
                        <Send className="w-4 h-4" />
                        Submit
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}

      {/* Alert Dialog */}
      <AlertDialog
        isOpen={alert.isOpen}
        onClose={() => setAlert({ ...alert, isOpen: false })}
        type={alert.type}
        title={alert.title}
        message={alert.message}
        duration={alert.type === 'success' ? 3000 : 4000}
      />
    </AnimatePresence>,
    document.body
  );
};

export default HireMe;
