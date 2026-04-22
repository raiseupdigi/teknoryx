import React from 'react'

const ServiceApproach = () => {
  const pillars = [
    { title: '3D LiDAR Annotation', text: 'High-precision spatial mapping for complex environment perception.', icon: '🎯' },
    { title: 'Synthetic Data Generation', text: 'Infinite dataset diversity with photorealistic synthetic engines.', icon: '🦾' },
    { title: 'GAN-based Simulation', text: 'Advancing model robustness through edge-case generation.', icon: '🧬' },
    { title: 'AI Model Training', text: 'Specialized optimization for mission-critical mission training.', icon: '🧠' }
  ]

  return (
    <div className="elementor-element elementor-element-632af0b e-flex e-con-boxed e-con e-parent e-lazyloaded" data-id="632af0b" data-element_type="container" data-e-type="container" style={{ padding: '100px 0', backgroundColor: '#000' }}>
      <div className="e-con-inner" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="elementor-element elementor-element-b1c6897 e-con-full e-flex e-con e-child" data-id="b1c6897" data-element_type="container" data-e-type="container" style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div className="elementor-element elementor-element-c541f65 elementor-widget elementor-widget-text-editor" data-id="c541f65" data-element_type="widget" data-e-type="widget" data-widget_type="text-editor.default">
            <div className="elementor-widget-container">
              <p style={{ color: '#00d084', fontWeight: 'bold' }}>01 / ECOSYSTEM</p>
            </div>
          </div>
          <div className="elementor-element elementor-element-1ebee1c elementor-widget elementor-widget-heading" data-id="1ebee1c" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">
            <div className="elementor-widget-container">
              <h2 className="elementor-heading-title elementor-size-default" style={{ color: '#fff', fontSize: '50px', fontWeight: 'bold', marginBottom: '40px' }}>Our Service Ecosystem</h2>
              <p style={{ fontSize: '18px', color: '#888', maxWidth: '800px', margin: '0 auto' }}>The Intelligence Studio is built on four core service pillars, each designed to work independently or as part of a unified AI pipeline.</p>
            </div>
          </div>
        </div>
          
        <div className="elementor-element elementor-element-4e90f21 e-con-full e-flex e-con e-child" data-id="4e90f21" data-element_type="container" data-e-type="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px' }}>
            {pillars.map((pill, index) => (
              <div key={index} className="animated-slow animated fadeInUp" style={{ 
                animationDelay: `${index * 200}ms`, 
                backgroundColor: '#111', 
                padding: '40px 30px', 
                borderRadius: '20px',
                border: '1px solid #222',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
              }}
              onMouseOver={e => e.currentTarget.style.borderColor = '#00d084'}
              onMouseOut={e => e.currentTarget.style.borderColor = '#222'}>
                <div style={{ fontSize: '50px', marginBottom: '20px' }}>{pill.icon}</div>
                <h4 style={{ color: '#fff', fontSize: '22px', fontWeight: 'bold', marginBottom: '15px' }}>{pill.title}</h4>
                <p style={{ color: '#aaa', fontSize: '15px', lineHeight: '1.6' }}>{pill.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceApproach
