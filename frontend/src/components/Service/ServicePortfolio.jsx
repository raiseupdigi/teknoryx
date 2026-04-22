import React from 'react'

const ServicePortfolio = () => {
  const projects = [
    { title: 'Neural Road Mapping', category: 'Lidar', location: 'Tokyo, Japan', image: '/assets/portfolio-lidar.png' },
    { title: 'Synthetic Urban Engine', category: 'Simulation', location: 'London, UK', image: '/assets/portfolio-sim.png' },
    { title: 'Autonomous Perception', category: 'Training', location: 'Palo Alto, CA', image: '/assets/portfolio-train.png' }
  ]

  return (
    <div className="elementor-element elementor-element-780107c e-flex e-con-boxed e-con e-parent e-lazyloaded" data-id="780107c" data-element_type="container" data-e-type="container" style={{ padding: '100px 0', backgroundColor: '#111' }}>
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-263f88a e-con-full e-flex e-con e-child" data-id="263f88a" data-element_type="container" data-e-type="container">
          <div className="elementor-element elementor-element-c7e805f e-con-full e-flex e-con e-child" data-id="c7e805f" data-element_type="container" data-e-type="container">
            <div className="elementor-element elementor-element-c97e47c elementor-widget elementor-widget-text-editor" data-id="c97e47c" data-element_type="widget" data-e-type="widget" data-widget_type="text-editor.default">
              <div className="elementor-widget-container">
                <p style={{ color: '#00d084', fontWeight: 'bold' }}>005</p>
              </div>
            </div>
            <div className="elementor-element elementor-element-33c93cb elementor-widget__width-initial elementor-widget elementor-widget-heading" data-id="33c93cb" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title elementor-size-default" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold', marginBottom: '30px' }}>Explore the artistry behind our portfolio.</h2>
              </div>
            </div>
            <a href="#" style={{ color: '#00d084', fontWeight: 'bold', textDecoration: 'none', fontSize: '18px' }}>VIEW ALL WORKS →</a>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px', marginTop: '60px' }}>
          {projects.map((proj, index) => (
            <div key={index} className="animated-slow animated fadeInUp" style={{ animationDelay: `${index * 200}ms` }}>
              <div style={{ 
                height: '400px', 
                backgroundColor: '#222', 
                borderRadius: '30px', 
                marginBottom: '20px',
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.8))',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '40px',
                border: '1px solid #333',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ position: 'absolute', top: '30px', right: '30px', backgroundColor: '#00d084', padding: '10px 20px', borderRadius: '50px', fontWeight: 'bold', color: '#000' }}>{proj.category}</div>
                <h4 style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>{proj.title}</h4>
                <p style={{ color: '#aaa', fontSize: '16px' }}>{proj.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ServicePortfolio
