import React, { useState } from 'react';
import ProjectModal from './ProjectModal';

function ProjectsSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImg, setModalImg] = useState('');

  const openModal = (img) => {
    setModalImg(img);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalImg('');
  };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>My Projects</h2>
        <div className="project-grid">
          {/* Zim.gov.zw Project */}
          <div className="project-card">
            <div className="project-image" onClick={() => openModal('/images/projects/zim.gov/Screenshot (47).png')}>
              <img src="/images/projects/zim.gov/Screenshot (47).png" alt="Zim.gov.zw Redesign" />
            </div>
            <div className="project-info">
              <h3>Zim.gov.zw Redesign</h3>
              <p>A modern redesign of the official Zimbabwean government website.</p>
              <div className="project-links">
                <a href="https://zim-gov-zw.vercel.app/" target="_blank" rel="noopener noreferrer">Live Demo</a>
                <a href="https://github.com/takudzwamhanda/zim.gov.zw" target="_blank" rel="noopener noreferrer">Source Code</a>
              </div>
            </div>
          </div>
          {/* Audi Website Project */}
          <div className="project-card">
            <div className="project-image" onClick={() => openModal('/images/projects/audi/audi1.png')}>
              <img src="/images/projects/audi/audi1.png" alt="Audi Website" />
            </div>
            <div className="project-info">
              <h3>Audi Website</h3>
              <p>A responsive website built with HTML, CSS, and JavaScript.</p>
              <div className="project-links">
                <a href="https://audi-spare-parts.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">
                  <i className="fas fa-external-link-alt"></i>
                  Live Demo
                </a>
                <a href="https://github.com/takudzwamhanda/Audi-Spare-Parts" target="_blank" rel="noopener noreferrer" className="project-link">
                  <i className="fab fa-github"></i>
                  View Code
                </a>
              </div>
            </div>
          </div>
        </div>
        <ProjectModal isOpen={modalOpen} imageSrc={modalImg} onClose={closeModal} />
      </div>
    </section>
  );
}

export default ProjectsSection; 