import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import '../styles/Projects.css';

const projectsData = [
  {
    id: 1,
    title: 'AI-Powered Content Generator',
    description: 'A full-stack application leveraging GPT-4 for intelligent content creation with real-time collaboration features. Built with React, Node.js, and integrated LangChain for advanced prompt engineering.',
    technologies: ['React', 'Node.js', 'OpenAI', 'LangChain', 'MongoDB', 'WebSockets'],
    role: 'Full-Stack Developer & AI Integration Specialist',
    outcome: 'Reduced content creation time by 70% for marketing teams',
    color: 'cyan'
  },
  {
    id: 2,
    title: 'Predictive Analytics Dashboard',
    description: 'Advanced data visualization platform with ML-powered predictions. Implemented real-time data pipelines and interactive dashboards using Python, Pandas, and D3.js for comprehensive business insights.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Flask', 'D3.js', 'PostgreSQL'],
    role: 'Data Scientist & Backend Developer',
    outcome: 'Improved forecast accuracy by 45% and enabled data-driven decisions',
    color: 'magenta'
  },
  {
    id: 3,
    title: 'Interactive 3D Product Showcase',
    description: 'Immersive e-commerce experience with Three.js 3D models, AR preview capabilities, and seamless checkout flow. Features advanced rendering techniques and optimized performance for mobile devices.',
    technologies: ['React', 'Three.js', 'WebGL', 'Blender', 'Stripe', 'AWS S3'],
    role: 'Frontend Developer & 3D Graphics Specialist',
    outcome: 'Increased conversion rates by 35% and reduced product returns by 20%',
    color: 'cyan'
  }
];

const Projects = () => {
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
    <section className="projects-section section-container" ref={sectionRef}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`project-card project-card-${project.color}`}
            >
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-links">
                  <button className="project-link-btn" aria-label="View project">
                    <ExternalLink size={20} />
                  </button>
                  <button className="project-link-btn" aria-label="View code">
                    <Github size={20} />
                  </button>
                </div>
              </div>
              
              <p className="project-description">{project.description}</p>
              
              <div className="project-details">
                <div className="detail-section">
                  <span className="detail-label">Role:</span>
                  <span className="detail-value">{project.role}</span>
                </div>
                <div className="detail-section">
                  <span className="detail-label">Outcome:</span>
                  <span className="detail-value">{project.outcome}</span>
                </div>
              </div>
              
              <div className="project-technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
