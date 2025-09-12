import React, { useState, useEffect, useRef } from 'react';
import CertificateModal from './CertificateModal';

const certificates = [
  {
    id: 0,
    img: '/images/certificates/freecodecamp.org_certification_takudzwamhanda_responsive-web-design.png',
    alt: 'FreeCodeCamp Responsive Web Design Certificate',
    title: 'Responsive Web Design',
    issuer: 'FreeCodeCamp',
    description: 'Comprehensive training in HTML, CSS, and responsive design principles',
    date: 'Issued: 2025',
    isKey: true,
  },
  {
    id: 1,
    img: '/images/certificates/Google Fundamentals of Digital Marketing.png',
    alt: 'Google Digital Marketing Certificate',
    title: 'Fundamentals of Digital Marketing',
    issuer: 'Google',
    description: 'Comprehensive digital marketing training covering SEO, SEM, and analytics',
    date: 'Issued: 2025',
    isKey: true,
  },
  {
    id: 2,
    img: '/images/certificates/Allison Basic Concepts of Digital Marketing.png',
    alt: 'Allison Digital Marketing Certificate',
    title: 'Basic Concepts of Digital Marketing',
    issuer: 'Allison',
    description: 'Core principles and strategies in digital marketing',
    date: 'Issued: 2025',
    isKey: false,
  },
  {
    id: 3,
    img: '/images/certificates/Hubspot Digital Marketing.png',
    alt: 'HubSpot Digital Marketing Certificate',
    title: 'Digital Marketing',
    issuer: 'HubSpot',
    description: 'Advanced digital marketing strategies and inbound marketing techniques',
    date: 'Issued: 2025',
    isKey: true,
  },
  {
    id: 4,
    img: '/images/certificates/Allison Effective Communication in the Workplace.png',
    alt: 'Allison Effective Communication in the Workplace Certificate',
    title: 'Effective Communication in the Workplace',
    issuer: 'Allison',
    description: 'Mastered essential workplace communication skills and professional interaction techniques.',
    date: 'Issued: 2025',
    isKey: false,
  },
  {
    id: 5,
    img: '/images/certificates/Allison Introduction to Python.png',
    alt: 'Allison Introduction to Python Certificate',
    title: 'Introduction to Python',
    issuer: 'Allison',
    description: 'Fundamental Python programming concepts, syntax, and basic programming principles.',
    date: 'Issued: 2025',
    isKey: true,
  },
];

function CertificatesSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImg, setModalImg] = useState('');
  const [visibleCertificates, setVisibleCertificates] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const certificateRefs = useRef([]);

  const openModal = (img) => {
    setModalImg(img);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalImg('');
  };

  const handleCardFlip = (id) => {
    setFlippedCards(prev => 
      prev.includes(id) 
        ? prev.filter(cardId => cardId !== id)
        : [...prev, id]
    );
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleCertificates(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    certificateRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="certificates" className="certificates">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Certificates & Achievements</h2>
          <p className="section-subtitle">Professional certifications and accomplishments</p>
        </div>
        <div className="certificates-grid">
          {certificates.map((cert, idx) => (
            <div
              ref={el => certificateRefs.current[idx] = el}
              data-index={idx}
              className={`certificate-card ${visibleCertificates.includes(idx) ? 'visible' : ''} ${cert.isKey ? 'key-certificate' : ''}`}
              key={cert.id}
              onClick={() => openModal(cert.img)}
              onMouseEnter={() => handleCardFlip(cert.id)}
              onMouseLeave={() => handleCardFlip(cert.id)}
            >
              <div className={`card-inner ${flippedCards.includes(cert.id) ? 'flipped' : ''}`}>
                <div className="card-front">
                  <div className="certificate-image">
                    <img src={cert.img} alt={cert.alt} />
                    {cert.isKey && <div className="key-badge pulse">⭐</div>}
                  </div>
                  <div className="certificate-info">
                    <h3>{cert.title}</h3>
                    <p className="issuer">{cert.issuer}</p>
                    <p className="date">{cert.date}</p>
                  </div>
                </div>
                <div className="card-back">
                  <div className="back-content">
                    <h3>{cert.title}</h3>
                    <p className="issuer">{cert.issuer}</p>
                    <p className="description">{cert.description}</p>
                    <div className="flip-indicator">
                      <i className="fas fa-mouse-pointer"></i>
                      <span>Hover to flip</span>
                    </div>
                  </div>
                </div>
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