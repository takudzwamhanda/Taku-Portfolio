import React, { useState } from 'react';
import CertificateModal from './CertificateModal';

const certificates = [
  {
    img: '/images/certificates/freecodecamp.org_certification_takudzwamhanda_responsive-web-design.png',
    alt: 'FreeCodeCamp Responsive Web Design Certificate',
    title: 'Responsive Web Design',
    issuer: 'FreeCodeCamp',
    description: 'Comprehensive training in HTML, CSS, and responsive design principles',
    date: 'Issued: 2025',
  },
  {
    img: '/images/certificates/Google Fundamentals of Digital Marketing.png',
    alt: 'Google Digital Marketing Certificate',
    title: 'Fundamentals of Digital Marketing',
    issuer: 'Google',
    description: 'Comprehensive digital marketing training covering SEO, SEM, and analytics',
    date: 'Issued: 2025',
  },
  {
    img: '/images/certificates/Allison Introduction to Python.png',
    alt: 'Allison Python Certificate',
    title: 'Introduction to Python',
    issuer: 'Allison',
    description: 'Fundamental Python programming concepts and practical applications',
    date: 'Issued: 2025',
  },
  {
    img: '/images/certificates/Allison Basic Concepts of Digital Marketing.png',
    alt: 'Allison Digital Marketing Certificate',
    title: 'Basic Concepts of Digital Marketing',
    issuer: 'Allison',
    description: 'Core principles and strategies in digital marketing',
    date: 'Issued: 2025',
  },
  {
    img: '/images/certificates/Hubspot Digital Marketing.png',
    alt: 'HubSpot Digital Marketing Certificate',
    title: 'Digital Marketing',
    issuer: 'HubSpot',
    description: 'Advanced digital marketing strategies and inbound marketing techniques',
    date: 'Issued: 2025',
  },
  {
    img: '/images/certificates/Allison Effective Communication in the Workplace.png',
    alt: 'Allison Effective Communication in the Workplace Certificate',
    title: 'Effective Communication in the Workplace',
    issuer: 'Allison',
    description: 'Mastered essential workplace communication skills and professional interaction techniques.',
    date: 'Issued: 2025',
  },
];

function CertificatesSection() {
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
    <section id="certificates" className="certificates">
      <div className="container">
        <div className="section-header">
          <h2>Certificates & Achievements</h2>
          <p>Professional certifications and accomplishments</p>
        </div>
        <div className="certificates-grid">
          {certificates.map((cert, idx) => (
            <div
              className="certificate-card"
              key={idx}
              onClick={() => openModal(cert.img)}
              style={{ cursor: 'pointer' }}
            >
              <div className="certificate-image">
                <img src={cert.img} alt={cert.alt} />
              </div>
              <div className="certificate-info">
                <h3>{cert.title}</h3>
                <p className="issuer">{cert.issuer}</p>
                <p className="description">{cert.description}</p>
                <p className="date">{cert.date}</p>
              </div>
            </div>
          ))}
        </div>
        <CertificateModal isOpen={modalOpen} imageSrc={modalImg} onClose={closeModal} />
      </div>
    </section>
  );
}

export default CertificatesSection; 