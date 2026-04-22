import React from 'react'

const Philosophy = () => {
  const advantages = [
    {
      title: 'High-accuracy data annotation pipelines',
      text: 'Our specialized workflows deliver pixel-perfect precision for LiDAR, image, and video annotation, meeting the stringent requirements of mission-critical AI.',
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
    },
    {
      title: 'Scalable and customizable solutions',
      text: 'From small-scale pilot projects to enterprise-level datasets, our infrastructure scales dynamically to match your specific model development velocity.',
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
    },
    {
      title: 'Strong focus on quality assurance',
      text: 'Every data point undergoes a multi-stage human-in-the-loop validation process by domain experts to ensure ground-truth accuracy.',
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
    },
    {
      title: 'Expertise in complex AI training workflows',
      text: 'We simplify the path to deployment by integrating advanced simulation and synthetic data generation into your specialized training pipelines.',
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
    }
  ]

  return (
    <div className="responsive-padding philosophy-section" style={{ padding: '0 20px 80px', backgroundColor: '#000', width: '100%' }}>
      <div className="e-con-inner">
        
        {/* Top Header Section (Left Alignment) */}
        <div className="elementor-element elementor-element-be75c02 e-con-full e-flex e-con e-child" style={{ marginBottom: '60px', textAlign: 'left', borderLeft: '3px solid #00d084', paddingLeft: '30px' }}>
          <div className="elementor-element elementor-element-db9ded0 e-con-full e-flex e-con e-child" style={{ alignItems: 'flex-start' }}>
            <div className="elementor-element elementor-element-ba86e80 elementor-widget elementor-widget-heading">
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title responsive-title" style={{ color: '#fff', fontSize: '50px', fontWeight: 'bold', marginBottom: '20px' }}>Precision Advantage</h2>
              </div>
            </div>
            <div className="elementor-element elementor-element-2c2865c elementor-widget elementor-widget-heading">
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title responsive-subtitle" style={{ color: '#888', fontSize: '20px', maxWidth: '800px', lineHeight: '1.6' }}>
                  Why leading AI organizations choose Teknoryx for their mission-critical data engineering and high-fidelity model training.
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid (Responsive Class) */}
        <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', marginTop: '40px' }}>
          {advantages.map((adv, index) => (
            <div key={index} className="animated fadeInUp" style={{ 
              animationDelay: `${index * 150}ms`, 
              backgroundColor: '#111', 
              padding: '40px 30px', 
              borderRadius: '20px',
              border: '1px solid #222',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
            onMouseOver={e => e.currentTarget.style.borderColor = '#00d084'}
            onMouseOut={e => e.currentTarget.style.borderColor = '#222'}>
              <div style={{ fontSize: '40px', marginBottom: '20px' }}>{adv.icon}</div>
              <h3 className="mobile-card-title" style={{ color: '#fff', fontSize: '20px', fontWeight: '700', marginBottom: '15px', lineHeight: '1.4' }}>{adv.title}</h3>
              <p className="mobile-card-text" style={{ color: '#888', fontSize: '15px', lineHeight: '1.6', margin: 0 }}>{adv.text}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Philosophy
