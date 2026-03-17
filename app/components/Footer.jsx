"use client"

import Link from "next/link"
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-box">
          <img className="logo" src="/logo_registered-1.webp" alt="Shulyn Technologies" />
          <p>
            Shulyn Technologies is a trusted partner in digital transformation, combining certified processes,
            innovative technology, and expert delivery across domains.
          </p>

          <div className="socials">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>

        <div className="footer-box">
          <h3>Company</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-box">
          <h3>Services</h3>
          <ul>
            <li><Link href="#">App Development</Link></li>
            <li><Link href="#">Web Development</Link></li>
            <li><Link href="#">Dedicated Teams</Link></li>
            <li><Link href="#">IoT & Wearables</Link></li>
          </ul>
        </div>

        <div className="footer-box">
          <h3>Get in Touch</h3>
          <p>📍 India</p>
          <p>📧 <a href="mailto:support@shulyn.com" style={{ color: '#94a3b8' }}>support@shulyn.com</a></p>
          <p>📞 +91 98765 43210</p>

          <div className="newsletter">
            <p>Subscribe for updates:</p>
            <input type="email" placeholder="Email address" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #1e293b', marginTop: '8px' }} />
            <button className="btn" style={{ marginTop: '12px' }}>Subscribe</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Shulyn Technologies. All rights reserved.
      </div>
    </footer>
  )
}