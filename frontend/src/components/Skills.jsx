import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Brain, Palette } from 'lucide-react';
import '../styles/Skills.css';

const skillsData = [
  {
    category: 'Front-end',
    icon: Palette,
    color: 'cyan',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Three.js', 'Framer Motion', 'Tailwind CSS'],
    description: 'Crafting beautiful, responsive, and interactive user interfaces'
  },
  {
    category: 'Back-end',
    icon: Code2,
    color: 'magenta',
    skills: ['Node.js', 'Python', 'Django', 'Flask', 'FastAPI', 'REST APIs', 'GraphQL'],
    description: 'Building robust, scalable server-side applications'
  },
  {
    category: 'Data Science',
    icon: Database,
    color: 'cyan',
    skills: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Data Visualization', 'ML Pipelines'],
    description: 'Extracting insights and building predictive models from data'
  },
  {
    category: 'AI & LLM',
    icon: Brain,
    color: 'magenta',
    skills: ['Prompt Engineering', 'Fine-tuning', 'RAG Systems', 'LangChain', 'OpenAI', 'Model Deployment', 'AI Integration'],
    description: 'Integrating cutting-edge AI and language models into applications'
  }
];

const Skills = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
    <section className="skills-section section-container" ref={sectionRef}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Skills & Expertise</h2>
        
        <div className="skills-grid">
          {skillsData.map((skillSet, index) => {
            const Icon = skillSet.icon;
            return (
              <motion.div
                key={skillSet.category}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`skill-card skill-card-${skillSet.color}`}
              >
                <div className="skill-icon-wrapper">
                  <Icon className="skill-icon" size={40} />
                </div>
                
                <h3 className="skill-category">{skillSet.category}</h3>
                <p className="skill-description">{skillSet.description}</p>
                
                <div className="skills-list">
                  {skillSet.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
