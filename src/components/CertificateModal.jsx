import React from 'react';

function CertificateModal({ isOpen, imageSrc, onClose }) {
  if (!isOpen) return null;
  return (
    <div id="certificateModal" className="certificate-modal" style={{ display: 'flex' }} onClick={e => { if (e.target.id === 'certificateModal') onClose(); }}>
      <span className="close-modal" onClick={onClose}>&times;</span>
      <img className="modal-content" id="modalImage" src={imageSrc} alt="Certificate" />
    </div>
  );
}

export default CertificateModal; 