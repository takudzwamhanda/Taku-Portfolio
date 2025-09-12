import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  // EmailJS Configuration
  const EMAILJS_CONFIG = {
    serviceId: 'service_ngbq7fb',
    templateId: 'template_xgpdluf', 
    publicKey: 'I_f6Yl4eLJksxa-N7'
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // Check if credentials are still placeholder values
      if (EMAILJS_CONFIG.serviceId === 'YOUR_SERVICE_ID' || 
          EMAILJS_CONFIG.templateId === 'YOUR_TEMPLATE_ID' || 
          EMAILJS_CONFIG.publicKey === 'YOUR_PUBLIC_KEY') {
        // Fallback: Open email client
        const subject = `Portfolio Contact from ${formData.name}`;
        const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
        const mailtoLink = `mailto:noiamalvistacool02@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        window.open(mailtoLink);
        setSubmitStatus('fallback');
        setFormData({ name: '', email: '', message: '' });
        return;
      }

      // Use EmailJS v4 syntax with proper template variables
      const templateParams = {
        user_name: formData.name,
        user_email: formData.email,
        message: formData.message,
        to_email: 'noiamalvistacool02@gmail.com'
      };

      console.log('Sending email with params:', templateParams);
      
      const result = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams,
        EMAILJS_CONFIG.publicKey
      );

      console.log('EmailJS result:', result);
      
      if (result.status === 200) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(`EmailJS returned status: ${result.status}`);
      }
    } catch (error) {
      console.error('Email send failed:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.status,
        text: error.text
      });
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <span>noiamalvistacool02@gmail.com</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <span>mhandatakudzwa07@gmail.com</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <span>+263 771 830 494</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <span>+263 716 379 741</span>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <input 
                type="text" 
                id="name" 
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleInputChange}
                required 
              />
            </div>
            <div className="form-group">
              <input 
                type="email" 
                id="email" 
                placeholder="Your Email" 
                value={formData.email}
                onChange={handleInputChange}
                required 
              />
            </div>
            <div className="form-group">
              <textarea 
                id="message" 
                placeholder="Your Message" 
                value={formData.message}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
            {submitStatus === 'success' && (
              <div className="success-message">
                Message sent successfully! I'll get back to you soon.
              </div>
            )}
            {submitStatus === 'fallback' && (
              <div className="success-message">
                Opening your email client... Please send the email manually. Thank you!
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="error-message">
                Failed to send message. Please try again or contact me directly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection; 