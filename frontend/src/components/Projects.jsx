import React from 'react';
import './Projects.css';
import SectionHeader from './SectionHeader';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
    {
        id: 1,
        title: "MeetLoop — AI Meeting Intelligence Platform",
        description: "A full-stack SaaS platform that converts meeting transcripts into actionable tasks, decisions, summaries, and follow-ups using Google Gemini AI, with real-time Socket.io team collaboration.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI", "Socket.io", "JWT"],
        liveLink: "https://meetloop-jet.vercel.app/",
        githubLink: "https://github.com/DevSaloni/MeetLoop",
        image: "/project4-banner.png"
    },
    {
        id: 2,
        title: "ProjectVista — College Project Management",
        description: "A role-based platform connecting students, mentors, and recruiters with dedicated project management, mentor approval verification workflows, and real-time Socket.io communication.",
        tech: ["Next.js", "Node.js", "Express.js", "MongoDB", "JWT", "Socket.io"],
        liveLink: "https://college-project-showcase.vercel.app/",
        githubLink: "https://github.com/DevSaloni/college-project-showcase",
        image: "/project2-banner.png"
    },
    {
        id: 3,
        title: "Smart Lost and Found",
        description: "An AI-powered recovery ecosystem that automates matching lost items using multimodal analysis and real-time smart notifications.",
        tech: ["React.js", "Express.js", "Node.js", "PostgreSQL", "Gemini AI", "Socket.io"],
        liveLink: "https://smart-lost-found.vercel.app/",
        githubLink: "https://github.com/DevSaloni/smart-lost-found",
        image: "/project3-banner.png"
    },
    {
        id: 4,
        title: "FormSaathi AI — Multilingual Voice & Form Guide",
        description: "An accessible civic AI assistant built with Google AI Studio and Gemini multimodal analysis, guiding citizens through complex application forms in Marathi, Hindi, and English.",
        tech: ["Google AI Studio", "Gemini AI", "React.js", "TypeScript", "Voice AI"],
        liveLink: "https://formsaathi-ai.ai.studio/",
        githubLink: "https://github.com/DevSaloni",
        image: "/formsaathi-banner.jpg"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="projects-section section">
            <div className="container">
                <SectionHeader title="projects" />

                <div className="projects-grid">
                    {projectsData.map((project) => (
                        <div className="project-card" key={project.id}>
                            <div className="project-image-container">
                                <div className="browser-header">
                                    <div className="dot red"></div>
                                    <div className="dot yellow"></div>
                                    <div className="dot green"></div>
                                </div>
                                <div className="project-image">
                                    <img src={project.image} alt={project.title} />
                                </div>
                            </div>

                            <div className="project-content">

                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>

                                <div className="project-tech">
                                    {project.tech.map((tech, index) => (
                                        <span key={index} className="tech-tag">{tech}</span>
                                    ))}
                                </div>

                                <div className="project-links">
                                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn-link">
                                        Live Demo <FaExternalLinkAlt />
                                    </a>
                                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn-git">
                                        GitHub <FaGithub />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="more-projects">
                    <a href="https://github.com/DevSaloni" target="_blank" rel="noopener noreferrer" className="view-all-btn">
                        View All on GitHub <span>~~&gt;</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
