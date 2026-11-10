import React, { useEffect, useState } from 'react';
import './Hero.css';
import { FaGithub, FaLinkedinIn, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const roles = ["Full Stack Developer", "React.js / Next.js Developer", "Node.js REST API Dev"];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500); // Pause at end
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="hero-container">
      {/* Background Grid using CSS */}
      <div className="grid-overlay"></div>

      <div className="hero-content">
        <div className="hero-text">
          <p className="greeting font-mono">
            <span className="cli-prefix">&gt;</span> Hello, world! I am
          </p>

          <h1 className="name-title glitch-wrapper">
            <span className="glitch" data-text="Saloni Pawar">Saloni <span className="text-rani">Pawar</span></span>
          </h1>

          <div className="role-wrapper font-mono">
            <span className="hash">#</span>
            <span className="role-text">{text}</span>
            <span className="cursor">|</span>
          </div>

          <p className="description">
            Full Stack Developer skilled in <span className="highlight">React.js</span>, <span className="highlight">Next.js</span>, and <span className="highlight">Node.js</span> REST APIs.
            Experienced in building responsive web applications with AI integrations, real-time collaboration with Socket.io, and modern database management.
          </p>

          <div className="cta-group">
            <a href="#projects" className="btn-primary" onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Check Projects <span className="arrow">➔</span>
            </a>
            <a href="/resume.pdf" download="Saloni_Pawar_Resume.pdf" className="btn-outline">
              Download CV
            </a>
          </div>

          {/* Restoring social links as they were part of the "prev" design usually */}
          <div className="social-links">
            <a href="https://github.com/DevSaloni" target="_blank" rel="noreferrer" className="social-icon-btn" title="GitHub"><FaGithub /></a>
            <a href="https://linkedin.com/in/saloni-pawar-630b23270" target="_blank" rel="noreferrer" className="social-icon-btn" title="LinkedIn"><FaLinkedinIn /></a>
            <a href="https://leetcode.com/u/Saloni29Pawar/" target="_blank" rel="noreferrer" className="social-icon-btn" title="LeetCode"><SiLeetcode /></a>
            <a href="https://x.com/SaloniPawa56635" target="_blank" rel="noreferrer" className="social-icon-btn" title="Twitter"><FaTwitter /></a>
            <a href="mailto:salonipawar294@gmail.com" target="_blank" rel="noreferrer" className="social-icon-btn" title="Email"><FaEnvelope /></a>
          </div>

        </div>

        <div className="hero-visual" style={{ transform: `translate(-${mousePosition.x}px, -${mousePosition.y}px)` }}>
          <div className="image-frame">
            <img src="/lofi-code-girl-v2.png" alt="Saloni Pawar" className="profile-img" />
            <div className="frame-border"></div>

            <div className="code-snippet-card">
              <pre>
                <code>
                  <span className="k">const</span> <span className="v">developer</span> = <span className="b">{`{`}</span>{'\n'}
                  {'  '}name: <span className="s">"Saloni"</span>,{'\n'}
                  {'  '}skills: [<span className="s">"React.js"</span>, <span className="s">"Node.js"</span>, <span className="s">"Next.js"</span>],{'\n'}
                  {'  '}hardWorker: <span className="k">true</span>{'\n'}
                  <span className="b">{`}`}</span>;
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
