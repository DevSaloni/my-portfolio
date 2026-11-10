import React, { useState } from 'react';
import './Certifications.css';
import SectionHeader from './SectionHeader';
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaEye,
  FaTimes,
  FaCopy,
  FaCheck
} from 'react-icons/fa';
import { SiGoogle } from 'react-icons/si';

// Add future certifications simply by adding new objects to this array!
const certificationsData = [
  {
    id: 1,
    title: "Build & Deploy AI Apps with Google AI Studio: Multilingual AI Speech App Development",
    issuer: "HCL GUVI",
    issuerLogo: <SiGoogle className="google-icon" />,
    category: "AI & Machine Learning",
    issueDate: "Oct 2026",
    credentialId: "g19J3O7e16273A7z04",
    verifyLink: "https://www.guvi.in/verify-certificate?id=g19J3O7e16273A7z04",
    image: "/cert-guvi-ai.png",
    description: "Hands-on training and certification in building and deploying production-ready AI applications using Google AI Studio. Mastered prompt engineering, multimodal analysis, and voice-assisted workflows for citizen empowerment applications.",
    skills: ["Google AI Studio", "Gemini Multimodal", "Prompt Engineering", "Multilingual Speech AI", "Cloud Deployment"],
    relatedProjectLink: "https://formsaathi-ai.ai.studio/",
    relatedProjectName: "FormSaathi AI"
  }
];

const Certifications = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  // Extract unique categories dynamically
  const categories = ['All', ...new Set(certificationsData.map(c => c.category))];

  const filteredCerts = activeFilter === 'All'
    ? certificationsData
    : certificationsData.filter(c => c.category === activeFilter);

  const handleCopyId = (id) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="certifications" className="certifications-section section">
      <div className="container">
        <SectionHeader title="certifications" />

        <div className="cert-section-intro">
          <p className="cert-subtitle">
            Verified credentials, industry certifications, and specialized technical achievements.
          </p>

          {categories.length > 2 && (
            <div className="cert-filter-bar">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`cert-filter-btn ${activeFilter === category ? 'active' : ''}`}
                  onClick={() => setActiveFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="certifications-grid">
          {filteredCerts.map((cert) => (
            <div className="cert-card-visual" key={cert.id}>
              {/* Certificate Image Frame */}
              <div
                className="cert-image-frame"
                onClick={() => setSelectedImage(cert)}
                title="Click to view full certificate"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="cert-img-thumb"
                  loading="lazy"
                />
                <div className="cert-image-overlay">
                  <span className="cert-zoom-btn">
                    <FaEye /> View Certificate
                  </span>
                </div>
                <div className="cert-verified-badge">
                  <FaCheckCircle /> Verified
                </div>
              </div>

              {/* Certificate Content */}
              <div className="cert-card-body">
                <div className="cert-top-meta">
                  <span className="cert-issuer-badge">
                    {cert.issuerLogo} {cert.issuer}
                  </span>
                  <span className="cert-date-badge font-mono">{cert.issueDate}</span>
                </div>

                <h3 className="cert-card-title">{cert.title}</h3>

                {/* Credential ID Pill with Quick Copy */}
                <div className="cert-cred-row">
                  <span className="cert-cred-text font-mono">
                    ID: <strong>{cert.credentialId}</strong>
                  </span>
                  <button
                    className="cert-copy-btn"
                    onClick={() => handleCopyId(cert.credentialId)}
                    title="Copy Credential ID"
                    aria-label="Copy Credential ID"
                  >
                    {copiedId === cert.credentialId ? <FaCheck className="copied" /> : <FaCopy />}
                  </button>
                </div>

                <p className="cert-card-desc">{cert.description}</p>

                {/* Skills tags */}
                <div className="cert-skills-list">
                  {cert.skills.map((skill, index) => (
                    <span key={index} className="cert-skill-pill">{skill}</span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="cert-actions-row">
                  <a
                    href={cert.verifyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-primary-btn"
                  >
                    <FaCheckCircle /> Verify Online <FaExternalLinkAlt className="mini-icon" />
                  </a>

                  <button
                    onClick={() => setSelectedImage(cert)}
                    className="cert-outline-btn"
                  >
                    <FaEye /> Preview
                  </button>

                  {cert.relatedProjectLink && (
                    <a
                      href={cert.relatedProjectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-project-link-btn"
                      title={`Visit ${cert.relatedProjectName}`}
                    >
                      Project Demo <FaExternalLinkAlt className="mini-icon" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Certificate Image */}
      {selectedImage && (
        <div className="cert-modal-backdrop" onClick={() => setSelectedImage(null)}>
          <div className="cert-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="cert-modal-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close"
            >
              <FaTimes />
            </button>

            <div className="cert-modal-header">
              <h4 className="cert-modal-title">{selectedImage.title}</h4>
              <p className="cert-modal-sub">
                Issued by {selectedImage.issuer} • {selectedImage.issueDate}
              </p>
            </div>

            <div className="cert-modal-image-wrapper">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="cert-modal-full-img"
              />
            </div>

            <div className="cert-modal-footer">
              <span className="font-mono cert-modal-cred">
                Credential ID: <strong>{selectedImage.credentialId}</strong>
              </span>
              <a
                href={selectedImage.verifyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-primary-btn"
              >
                <FaCheckCircle /> Verify on Official Portal <FaExternalLinkAlt />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
