import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="elementor-element elementor-element-9e6e761 e-flex e-con-boxed e-con e-parent e-lazyloaded" style={{ 
      backgroundImage: 'url("/307931.jpg")', 
      backgroundSize: 'cover', 
      backgroundPosition: 'right center', 
      minHeight: '80vh', 
      display: 'flex', 
      alignItems: 'center', 
      position: 'relative',
      backgroundColor: '#000',
      overflow: 'hidden'
    }}>
      {/* Dark Overlay for readability */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        background: 'linear-gradient(to right, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.1) 100%)', 
        zIndex: 1 
      }}></div>

      <div className="e-con-inner" style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '120px 20px 100px' }}>
        <div style={{ maxWidth: '700px' }}>
          <h2 style={{ 
            fontSize: '14px', 
            color: '#00d084', 
            fontWeight: 'bold', 
            textTransform: 'uppercase', 
            letterSpacing: '4px', 
            marginBottom: '20px',
            animation: 'fadeInLeft 1s ease'
          }}>AI PRECISION FRAMEWORK</h2>
          
          <h1 className="hero-main-title" style={{ 
            fontSize: '64px', 
            fontWeight: '900', 
            color: '#fff', 
            lineHeight: '1.1', 
            marginBottom: '30px',
            animation: 'fadeInLeft 1.2s ease'
          }}>
            The Teknoryx <span style={{ color: '#00d084' }}>AI-First</span> Value Framework
          </h1>
          
          <p style={{ 
            fontSize: '20px', 
            color: '#ccc', 
            lineHeight: '1.6', 
            marginBottom: '40px',
            maxWidth: '600px',
            animation: 'fadeInLeft 1.4s ease'
          }}>
            Unlock measurable business value with our ground-truth data pipelines and simulation-driven AI engineering.
          </p>

          <div style={{ display: 'flex', gap: '20px', animation: 'fadeInLeft 1.6s ease' }}>
            <Link to="/connect" className="elementor-button" style={{ 
              backgroundColor: '#00d084', 
              color: '#000', 
              padding: '12px 28px', 
              borderRadius: '50px', 
              fontWeight: 'bold', 
              textDecoration: 'none', 
              textTransform: 'uppercase', 
              letterSpacing: '1px',
              fontSize: '13px',
              transition: 'transform 0.3s',
              display: 'inline-block',
              textAlign: 'center',
              minWidth: '160px'
            }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>
              Know More
            </Link>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @media (max-width: 768px) {
          .hero-main-title { font-size: 36px !important; }
        }
      `}} />
    </div>
  )
}

export default Hero
