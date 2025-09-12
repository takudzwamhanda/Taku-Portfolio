import React, { useState, useEffect, useRef } from 'react';
import ProjectModal from './ProjectModal';

function ProjectsSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImg, setModalImg] = useState('');
  const [visibleProjects, setVisibleProjects] = useState([]);
  const projectRefs = useRef([]);

  const openModal = (img) => {
    setModalImg(img);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalImg('');
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleProjects(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    projectRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 0,
      title: "Zim.gov.zw Redesign",
      description: "A modern redesign of the official Zimbabwean government website.",
      image: "/images/projects/zim.gov/Screenshot (47).png",
      liveDemo: "https://zim-gov-zw.vercel.app/",
      sourceCode: "https://github.com/takudzwamhanda/zim.gov.zw",
      tech: ["React", "CSS3", "JavaScript", "Responsive Design"]
    },
    {
      id: 1,
      title: "PS-Finder",
      description: "A modern web application for finding and discovering free parking spots in the CBD.",
      image: "/images/projects/PS-Finder/1.png",
      liveDemo: "https://ps-finder.vercel.app/",
      sourceCode: "https://github.com/takudzwamhanda/PSFinder",
      tech: ["React", "CSS3", "JavaScript", "Responsive Design"]
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="project-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              ref={el => projectRefs.current[index] = el}
              data-index={index}
              className={`project-card ${visibleProjects.includes(index) ? 'visible' : ''}`}
            >
              <div className="project-mockup">
                <div className="mockup-frame">
                  <div className="mockup-header">
                    <div className="mockup-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className="project-image" onClick={() => openModal(project.image)}>
                    <img src={project.image} alt={project.title} />
                    <div className="project-overlay">
                      <div className="overlay-content">
                        <i className="fas fa-search-plus"></i>
                        <span>View Details</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="project-link">
                    <i className="fas fa-external-link-alt"></i>
                    Live Demo
                  </a>
                  <a href={project.sourceCode} target="_blank" rel="noopener noreferrer" className="project-link">
                    <i className="fab fa-github"></i>
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <ProjectModal isOpen={modalOpen} imageSrc={modalImg} onClose={closeModal} />
      </div>
    </section>
  );
}

export default ProjectsSection; 