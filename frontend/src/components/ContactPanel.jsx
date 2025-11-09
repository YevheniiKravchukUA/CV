import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Github, FileText, X } from 'lucide-react';
import '../styles/ContactPanel.css';

const ContactPanel = () => {
  const [isOpen, setIsOpen] = useState(false);

  const togglePanel = () => {
    setIsOpen(!isOpen);
  };

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'yevhenii.kravchuk@example.com',
      href: 'mailto:yevhenii.kravchuk@example.com',
      color: 'cyan'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/yevhenii-kravchuk',
      href: 'https://linkedin.com',
      color: 'cyan'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/yevhenii-kravchuk',
      href: 'https://github.com',
      color: 'magenta'
    },
    {
      icon: FileText,
      label: 'Download CV',
      value: 'Download Resume (PDF)',
      href: '#',
      color: 'magenta'
    }
  ];

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        className="contact-toggle-btn"
        onClick={togglePanel}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
      >
        {isOpen ? <X size={24} /> : <Mail size={24} />}
      </motion.button>

      {/* Contact Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="contact-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={togglePanel}
            />

            {/* Panel */}
            <motion.div
              className="contact-panel"
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="contact-panel-header">
                <h3 className="contact-panel-title">Get In Touch</h3>
                <p className="contact-panel-subtitle">
                  Let's build something amazing together
                </p>
              </div>

              <div className="contact-links-container">
                {contactLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`contact-link contact-link-${link.color}`}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: -5 }}
                    >
                      <div className="contact-link-icon">
                        <Icon size={24} />
                      </div>
                      <div className="contact-link-content">
                        <div className="contact-link-label">{link.label}</div>
                        <div className="contact-link-value">{link.value}</div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default ContactPanel;
