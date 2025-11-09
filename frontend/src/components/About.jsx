import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className="about-section section-container" ref={sectionRef}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              A passionate developer bridging the gap between elegant frontend experiences 
              and powerful backend systems. My journey spans from crafting pixel-perfect 
              interfaces to architecting scalable data pipelines and integrating cutting-edge 
              AI solutions.
            </p>
            <p className="about-paragraph">
              Currently exploring the frontiers of Large Language Models and their practical 
              applications in modern software development. From prompt engineering to fine-tuning 
              and deployment, I specialize in making AI accessible and production-ready.
            </p>
          </div>
          
          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">10+</div>
              <div className="stat-label">AI Integrations</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
