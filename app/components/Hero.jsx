"use client";

import { useState } from "react";
import Image from "next/image";
import Img1 from "../public/ShulynTechnologies2.webp";

export default function Hero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [imageHovered, setImageHovered] = useState(false);

  const handleMouseMove = (event) => {
    if (imageHovered) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 20;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="section"
    >
      <div className="container hero-grid">

      <div
        className="hero-image-wrapper"
        style={{
          transition: 'transform 0.5s ease, opacity 0.5s ease',
          transform: `translate(${offset.x * -0.4}px, ${offset.y * -0.4}px)`,
          opacity: 1,
          alignSelf: 'start'
        }}
      >
        <Image src={Img1} width={520} height={420} alt="hero" />
      </div>

      <div
        onMouseEnter={() => setImageHovered(true)}
        onMouseLeave={() => setImageHovered(false)}
        style={{
          transition: 'transform 0.2s ease',
          transform: imageHovered
            ? 'translate(0, 0) scale(1.03)'
            : `translate(${offset.x}px, ${offset.y}px) scale(1.01)`
        }}
      >
        <h1 className="hero-heading">
          <span style={{ color: '#1fcf28' }}>Shulyn </span>
          <span style={{ color: '#2ca7a7' }}>Technologies</span>
        </h1>

        <p className="hero-subtitle">
          Pioneering the Future of IT with Customized Solutions, Seamless Integration,
          and Unmatched Expertise.
        </p>

        <button className="btn" style={{ marginTop: '24px' }}>
          Get Started
        </button>
      </div>
    </div>
  </section>
  );
}