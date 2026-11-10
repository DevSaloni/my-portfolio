import React from 'react';
import './Sidebar.css';
import { FaGithub, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const Sidebar = () => {
  return (
    <div className="sidebar-socials">
      <div className="line top"></div>
      <div className="social-links-vertical">
        <a href="https://github.com/DevSaloni" target="_blank" rel="noopener noreferrer" title="GitHub"><FaGithub /></a>
        <a href="https://linkedin.com/in/saloni-pawar-630b23270" target="_blank" rel="noopener noreferrer" title="LinkedIn"><FaLinkedinIn /></a>
        <a href="https://leetcode.com/u/Saloni29Pawar/" target="_blank" rel="noopener noreferrer" title="LeetCode"><SiLeetcode /></a>
        <a href="https://x.com/SaloniPawa56635" target="_blank" rel="noopener noreferrer" title="Twitter"><FaTwitter /></a>
      </div>
      <div className="line bottom"></div>
    </div>
  );
};

export default Sidebar;
