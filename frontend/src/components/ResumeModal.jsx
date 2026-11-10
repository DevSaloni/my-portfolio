import React, { useState } from 'react';
import './ResumeModal.css';
import {
  FaTimes,
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaGlobe,
  FaDownload,
  FaExternalLinkAlt,
  FaFileAlt,
  FaFilePdf
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const ResumeModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('doc'); // 'doc' or 'pdf'

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target.className === 'resume-modal-overlay') {
      onClose();
    }
  };

  return (
    <div className="resume-modal-overlay" onClick={handleBackdropClick}>
      <div className="resume-modal-content">
        <button className="close-resume" onClick={onClose} aria-label="Close modal">
          <FaTimes />
        </button>

        <div className="resume-modal-header-bar">
          <div className="resume-view-tabs">
            <button
              className={`resume-tab-btn ${activeTab === 'doc' ? 'active' : ''}`}
              onClick={() => setActiveTab('doc')}
            >
              <FaFileAlt /> Document View
            </button>
            <button
              className={`resume-tab-btn ${activeTab === 'pdf' ? 'active' : ''}`}
              onClick={() => setActiveTab('pdf')}
            >
              <FaFilePdf /> PDF Preview
            </button>
          </div>
        </div>

        {activeTab === 'pdf' ? (
          <div className="resume-pdf-frame-wrapper">
            <iframe
              src="/resume.pdf#toolbar=1"
              title="Saloni Adhikrao Pawar Resume"
              className="resume-pdf-iframe"
            />
          </div>
        ) : (
          <div className="resume-paper">
            <header className="resume-header">
              <h1 className="resume-name">Saloni <span className="text-rani">Adhikrao Pawar</span></h1>
              <p className="resume-tagline">FULL STACK DEVELOPER | REACT.JS | NODE.JS | NEXT.JS</p>

              <div className="resume-contact-info">
                <span><FaEnvelope className="text-rani" /> salonipawar294@gmail.com</span>
                <span><FaPhone className="text-rani" /> 9881927812</span>
              </div>

              <div className="resume-links">
                <a href="https://github.com/DevSaloni" target="_blank" rel="noreferrer">
                  <FaGithub /> GitHub
                </a>
                <a href="https://linkedin.com/in/saloni-pawar-630b23270" target="_blank" rel="noreferrer">
                  <FaLinkedin /> LinkedIn
                </a>
                <a href="https://leetcode.com/u/Saloni29Pawar/" target="_blank" rel="noreferrer">
                  <SiLeetcode /> LeetCode
                </a>
                <a href="https://salonipawar.vercel.app/" target="_blank" rel="noreferrer">
                  <FaGlobe /> Portfolio
                </a>
              </div>
            </header>

            <section className="resume-section">
              <h2 className="resume-section-title">Summary</h2>
              <p className="resume-text">
                Full Stack Developer with hands-on internship experience building React/Next.js applications and Node.js REST APIs. Built and deployed full-stack applications featuring AI integrations, JWT authentication, role-based access control, real-time collaboration with Socket.io, and analytics dashboards. Strong foundation in Java, Python, Data Structures & Algorithms, OOP, and modern web development.
              </p>
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Technical Skills</h2>
              <div className="resume-skills-grid">
                <div className="resume-skill-cat">
                  <strong>Languages:</strong> Java, Python, JavaScript, TypeScript, SQL, HTML, CSS
                </div>
                <div className="resume-skill-cat">
                  <strong>Frontend:</strong> React.js, Next.js, Tailwind CSS
                </div>
                <div className="resume-skill-cat">
                  <strong>Backend:</strong> Node.js, Express.js, REST APIs
                </div>
                <div className="resume-skill-cat">
                  <strong>Databases:</strong> MongoDB, PostgreSQL, Redis
                </div>
                <div className="resume-skill-cat">
                  <strong>Real-time & Auth:</strong> Socket.io, JWT Authentication
                </div>
                <div className="resume-skill-cat">
                  <strong>Tools:</strong> Git, GitHub, Postman, NPM, Vercel, Render
                </div>
              </div>
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Experience</h2>
              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>Full Stack Development Intern</h3>
                  <span className="resume-date">Jan 2026 – Apr 2026</span>
                </div>
                <h4 className="resume-sub">Techkrate (LURP Technologies Pvt. Ltd.)</h4>
                <ul className="resume-list">
                  <li>Converted Figma UI/UX designs into responsive React.js and Next.js interfaces, building reusable components and mobile-friendly layouts.</li>
                  <li>Integrated frontend components with backend REST APIs for dynamic data rendering, authentication flows, and responsive user workflows.</li>
                  <li>Optimized the company website for SEO by improving page metadata, titles, descriptions, and site structure; registered and verified the site in Google Search Console to monitor indexing and search performance.</li>
                </ul>
              </div>
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Projects</h2>
              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>
                    MeetLoop — AI Meeting Intelligence & Commitment Tracking Platform
                  </h3>
                  <div className="resume-project-links">
                    <a href="https://github.com/DevSaloni/MeetLoop" target="_blank" rel="noreferrer" className="resume-link-mini">
                      GitHub <FaExternalLinkAlt />
                    </a>
                    <a href="https://meetloop-jet.vercel.app/" target="_blank" rel="noreferrer" className="resume-link-mini">
                      Live Demo <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
                <p className="resume-tech">React.js, Node.js, Express.js, MongoDB, Gemini AI, Socket.io, JWT</p>
                <ul className="resume-list">
                  <li>Built and deployed a full-stack platform that converts meeting transcripts into actionable tasks, decisions, summaries, and follow-ups using Google Gemini AI.</li>
                  <li>Implemented real-time task assignment, notifications, team workspaces, and collaboration using Socket.io with JWT authentication and role-based access control.</li>
                  <li>Developed analytics dashboards and a command center for tracking task completion, overdue commitments, team reliability, and productivity metrics.</li>
                </ul>
              </div>

              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>
                    ProjectVista — College Project Management & Verification Platform
                  </h3>
                  <div className="resume-project-links">
                    <a href="https://github.com/DevSaloni/college-project-showcase" target="_blank" rel="noreferrer" className="resume-link-mini">
                      GitHub <FaExternalLinkAlt />
                    </a>
                    <a href="https://college-project-showcase.vercel.app/" target="_blank" rel="noreferrer" className="resume-link-mini">
                      Live Demo <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
                <p className="resume-tech">Next.js, Node.js, Express.js, MongoDB, JWT, Socket.io</p>
                <ul className="resume-list">
                  <li>Built a role-based platform connecting students, mentors, and recruiters through dedicated project management and discovery workflows.</li>
                  <li>Implemented mentor approval and project verification workflows, enabling approved projects to receive a Verified status before discovery.</li>
                  <li>Developed real-time mentor–student communication, progress tracking, and REST APIs using Socket.io and JWT authentication.</li>
                </ul>
              </div>

              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>
                    FormSaathi AI — Multilingual Voice & Form Guide
                  </h3>
                  <div className="resume-project-links">
                    <a href="https://formsaathi-ai.ai.studio/" target="_blank" rel="noreferrer" className="resume-link-mini">
                      Live App <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
                <p className="resume-tech">Google AI Studio, Gemini Multimodal, React.js, TypeScript, Voice AI</p>
                <ul className="resume-list">
                  <li>Built and deployed an accessible civic AI assistant using Google AI Studio and Gemini multimodal analysis to guide citizens through complex government forms.</li>
                  <li>Trained and structured intelligent prompt engineering workflows supporting multilingual assistance in Marathi, Hindi, and English.</li>
                </ul>
              </div>
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Certifications</h2>
              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>Build & Deploy AI Apps with Google AI Studio: Multilingual AI Speech App Development</h3>
                  <span className="resume-date">Oct 2026</span>
                </div>
                <h4 className="resume-sub">HCL GUVI | Credential ID: g19J3O7e16273A7z04</h4>
                <ul className="resume-list">
                  <li>
                    Built and deployed AI-powered applications using Google AI Studio — trained in prompt engineering, application design, and cloud-based deployment workflows.
                  </li>
                </ul>
                <div className="resume-project-links" style={{ marginTop: '8px' }}>
                  <a href="https://www.guvi.in/verify-certificate?id=g19J3O7e16273A7z04" target="_blank" rel="noreferrer" className="resume-link-mini">
                    Verify Certificate <FaExternalLinkAlt />
                  </a>
                  <a href="https://formsaathi-ai.ai.studio/" target="_blank" rel="noreferrer" className="resume-link-mini">
                    Live Project <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Achievements</h2>
              <div className="resume-item">
                <ul className="resume-list">
                  <li>
                    Solved 100+ Data Structures & Algorithms problems on LeetCode, strengthening problem-solving and Java-based DSA skills.{' '}
                    <a href="https://leetcode.com/u/Saloni29Pawar/" target="_blank" rel="noreferrer" className="resume-link-mini">
                      LeetCode Profile <FaExternalLinkAlt />
                    </a>
                  </li>
                </ul>
              </div>
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Education</h2>
              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>B.Tech. in Computer Science and Engineering</h3>
                  <span className="resume-date">2022 – 2026</span>
                </div>
                <h4 className="resume-sub">Nanasaheb Mahadik College of Engineering | CGPA: 7.32 / 10</h4>
                <p className="resume-text">
                  <strong>Relevant Coursework:</strong> Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Web Technologies
                </p>
              </div>
            </section>
          </div>
        )}

        <div className="resume-modal-footer">
          <div className="resume-footer-actions">
            <a
              href="/resume.pdf"
              download="Saloni_Pawar_Resume.pdf"
              className="download-btn-modal"
            >
              <FaDownload /> Download Resume PDF
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="view-btn-modal"
            >
              <FaExternalLinkAlt /> Open PDF in New Tab
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;