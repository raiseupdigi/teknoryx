import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer-area responsive-padding" style={{ padding: '80px 20px', backgroundColor: '#000', borderTop: '1px solid #222' }}>
      <div className="container responsive-flex footer-grid" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'space-between' }}>
        
        {/* Brand Column */}
        <div className="footer-column" style={{ flex: '1 1 300px' }}>
          <div className="footer-logo">
            <Link to="/" style={{ textDecoration: 'none' }}>
              <span className="responsive-logo" style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff', letterSpacing: '2px' }}>TEKNORYX</span>
            </Link>
          </div>
          <p className="footer-text" style={{ fontSize: '16px', color: '#888', marginTop: '20px', lineHeight: '1.6' }}>
            Building intelligent systems with precision data mapping and AI engineering solutions. Let's discuss your vision.
          </p>
        </div>

        {/* Services Column (Capabilities) */}
        <div className="footer-column" style={{ flex: '1 1 200px' }}>
          <h2 className="footer-heading" style={{ fontSize: '18px', color: '#fff', fontWeight: 'bold', marginBottom: '25px' }}>Services</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {[
              {name: '3D LiDAR Annotation', link: '/3d-lidar-annotation'}, 
              {name: 'Synthetic Data Generation', link: '/synthetic-data'}, 
              {name: 'GAN-based Simulation', link: '/gan-simulation'}, 
              {name: 'AI Model Training', link: '/model-training'}
            ].map((item) => (
              <li key={item.name} style={{ marginBottom: '12px' }}>
                <Link to={item.link} style={{ color: '#888', fontSize: '14px', textDecoration: 'none', transition: 'color 0.3s ease' }} 
                   onMouseOver={e => e.currentTarget.style.color = '#fff'} 
                   onMouseOut={e => e.currentTarget.style.color = '#888'}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Industries Column */}
        <div className="footer-column" style={{ flex: '1 1 200px' }}>
          <h2 className="footer-heading" style={{ fontSize: '18px', color: '#fff', fontWeight: 'bold', marginBottom: '25px' }}>Industries</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {[
              {name: 'Automotive', link: '/automotive'}, 
              {name: 'Smart Cities', link: '/smart-cities'}, 
              {name: 'Robotics', link: '/robotics'}, 
              {name: 'Healthcare', link: '/healthcare'}
            ].map((item) => (
              <li key={item.name} style={{ marginBottom: '12px' }}>
                <Link to={item.link} style={{ color: '#888', fontSize: '14px', textDecoration: 'none', transition: 'color 0.3s ease' }} 
                   onMouseOver={e => e.currentTarget.style.color = '#fff'} 
                   onMouseOut={e => e.currentTarget.style.color = '#888'}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="footer-column" style={{ flex: '1 1 200px' }}>
          <h2 className="footer-heading" style={{ fontSize: '18px', color: '#fff', fontWeight: 'bold', marginBottom: '25px' }}>Quick Links</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {['Home', 'AI & Data Services', 'Industry Solutions', 'Our Stories', 'Careers', 'Connect'].map((item) => (
              <li key={item} style={{ marginBottom: '12px' }}>
                <Link to={
                  item === 'Home' ? '/' : 
                  item === 'AI & Data Services' ? '/data-foundry' : 
                  item === 'Industry Solutions' ? '/solutionscape' : 
                  item === 'Our Stories' ? '/case-signals' : 
                  item === 'Careers' ? '/career' : 
                  item === 'Connect' ? '/connect' : '#'
                } style={{ color: '#888', fontSize: '14px', textDecoration: 'none', transition: 'color 0.3s ease' }} 
                   onMouseOver={e => e.currentTarget.style.color = '#fff'} 
                   onMouseOut={e => e.currentTarget.style.color = '#888'}>{item}</Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Copyright Footer */}
      <div className="footer-copyright" style={{ borderTop: '1px solid #111', marginTop: '60px', paddingTop: '30px', textAlign: 'center' }}>
        <p style={{ color: '#444', fontSize: '12px', margin: 0 }}>© 2026 Teknoryx. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
