"use client"; // Must be at the top for state!
import { useState } from 'react';
import Link from 'next/link';
import './global.css';



export default function MainPage() {
    return (
    <main className="menu-container">
    <header className="menu-header">
        <span>Eniola Bamgbelu</span>
        <hr className="menu-line" />
    </header>

      {/* Top Row: Social Squares */}
    <section className="social-row">
        <Link href="/Eniola Bamgbelu One Page Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className ="social-box"> Resume </Link>
        
            <Link href="https://github.com/richard523/cnwk-goal-tracker" target="_blank" className="social-box">Project: Code Ninjas Code Tracker</Link>
            <Link href ="https://github.com/ENOBANBU/Medical-AI-Bot" target="_blank" className="social-box"> Project: Medical AI Bot</Link>
        
            <Link href="https://github.com/kelkeljelly/gizmos" target = "_target" className="social-box">Project: Gizmos</Link>
            <Link href="https://github.com/ENOBANBU" target="_blank" className="social-box">Github</Link>
            
        <div className="social-box">more socials</div>
    </section>
    

    <hr className="menu-line" />

      {/* Bottom Section: Bento Grid */}
    <section className="bento-grid">
        <div className="bento-item small-square"></div>
        <div className="bento-item about-me"><p className="about-me">Hi, Im Eniola Bamgbelu. I am an aspiring Software Engineer and Current Student at Seven Lakes High School with a deep focus on 
            both front-end and back-end coding. I currently work as a Computer Science Tutor at Code Ninjas, where I mentor kids in JavaScript and Python. Outside of that, I
            love working on Computer Science projects that help me learn and evolve my skills as an engineer, and volunteering in my local community.
        </p>
        </div>
        <div className="bento-grid wide-footer">
            <div className="marquee-container">
                <div className="marquee-content">
                    <span>NEXT.JS</span>
                    <span>TYPESCRIPT</span>
                    <span>TAILWIND</span>
                    <span>JAVASCRIPT</span>
                    <span>PYTHON</span>
                    <span>PRISMA</span>

                    <span>NEXT.JS</span>
                    <span>TYPESCRIPT</span>
                    <span>TAILWIND</span>
                    <span>SUPABASE</span>
                    <span>PRISMA</span>
                    <span>FRAMER MOTION</span>
                </div>
            </div>
        </div>
    </section>
    </main>
);
}