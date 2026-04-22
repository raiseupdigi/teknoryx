import React from 'react'

const ServiceIntro = () => {
  const points = [
    { title: 'End-to-End AI Lifecycle', text: 'Comprehensive data lifecycle management from raw collection to deployment.' },
    { title: 'Real-World & Synthetic Integration', text: 'Seamless merger of complex real-world datasets with high-fidelity synthetic engineering.' },
    { title: 'High-Precision Annotation', text: 'Pixel-perfect precision and strict domain-expert quality control for ground-truth data.' },
    { title: 'Simulation-Driven Training', text: 'Advanced GAN-based simulation for identifying and handling critical edge-case scenarios.' },
    { title: 'Scalable Enterprise Infrastructure', text: 'Robust and secure infrastructure built for the velocity and scale of enterprise AI systems.' }
  ]

  return (
    <div className="elementor-element elementor-element-f9d0d39 e-flex e-con-boxed e-con e-parent e-lazyloaded" data-id="f9d0d39" data-element_type="container" data-e-type="container" style={{ padding: '100px 0', backgroundColor: '#111' }}>
      <div className="e-con-inner" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div className="elementor-element elementor-element-f75ca67 e-con-full e-flex e-con e-child" data-id="f75ca67" data-element_type="container" data-e-type="container" style={{ marginBottom: '60px' }}>
          <div className="elementor-element elementor-element-fe8e036 elementor-widget elementor-widget-text-editor" data-id="fe8e036" data-element_type="widget" data-e-type="widget" data-widget_type="text-editor.default">
            <div className="elementor-widget-container">
              <p style={{ color: '#00d084', fontWeight: 'bold', marginBottom: '10px' }}>⚡ INNOVATION</p>
            </div>
          </div>
          <div className="elementor-element elementor-element-2a83df8 elementor-widget elementor-widget-heading animated fadeInUp" data-id="2a83df8" data-element_type="widget" data-e-type="widget" data-settings='{"_animation":"fadeInUp"}' data-widget_type="heading.default">
            <div className="elementor-widget-container">
              <h2 className="elementor-heading-title elementor-size-default" style={{ color: '#fff', fontSize: '45px', fontWeight: 'bold' }}>What Makes Our Intelligence Studio Different</h2>
            </div>
          </div>
        </div>

        {/* Core Differences Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginTop: '40px' }}>
          {points.map((point, index) => (
            <div key={index} className="animated-slow animated fadeInUp" style={{ 
              animationDelay: `${index * 150}ms`, 
              backgroundColor: '#000', 
              padding: '40px 30px', 
              borderRadius: '20px',
              border: '1px solid #222',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}>
              <span style={{ fontSize: '32px', marginBottom: '20px' }}>✔️</span>
              <h4 style={{ color: '#fff', fontSize: '20px', fontWeight: 'bold', marginBottom: '15px' }}>{point.title}</h4>
              <p style={{ color: '#888', fontSize: '15px', lineHeight: '1.6' }}>{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ServiceIntro
