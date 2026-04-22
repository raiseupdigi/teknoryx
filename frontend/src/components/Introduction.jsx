import React from 'react'
import { Link } from 'react-router-dom'

const Introduction = () => {
  return (
    <div className="elementor-element elementor-element-cb1027d e-flex e-con-boxed e-con e-parent e-lazyloaded responsive-padding" style={{ padding: '0 20px 80px' }}>
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-baa7bf6 e-con-full e-flex e-con e-child responsive-flex" style={{ display: 'flex', gap: '80px', alignItems: 'center' }}>
          
          <div className="elementor-element elementor-element-34a0733 e-con-full e-flex e-con e-child" style={{ flex: '1' }}>
            <img decoding="async" src="/about us section.jpg" alt="Tech Excellence" style={{ borderRadius: '20px', width: '100%', height: 'auto', objectFit: 'cover', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
          </div>

          <div className="elementor-element elementor-element-e2a1477 e-con-full e-flex e-con e-child" style={{ flex: '1.5' }}>
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '14px', color: '#888', textTransform: 'uppercase', letterSpacing: '4px', fontWeight: 'bold' }}>About Us</h2>
            </div>
            
            <h2 className="responsive-title" style={{ fontSize: '50px', fontWeight: '800', lineHeight: '1.2', marginBottom: '30px', color: '#fff' }}>
              Delivering <span style={{ color: '#00d084' }}>high-quality data</span> & AI solutions.
            </h2>
            
            <p className="responsive-subtitle" style={{ fontSize: '18px', color: '#ccc', lineHeight: '1.8', marginBottom: '40px', textAlign: 'left' }}>
              We are a technology-driven company focused on transforming complex, unstructured data into reliable inputs for intelligent systems. By combining advanced annotation techniques, simulation technologies, and model training capabilities, we help organizations accelerate AI adoption and achieve real-world performance.
            </p>

            <Link to="/connect" style={{ padding: '14px 35px', backgroundColor: '#00d084', color: '#000', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '13px', minWidth: '180px', textAlign: 'center' }}>
              Let's Connect
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Introduction
