import React from 'react'
import { Link } from 'react-router-dom'

const Services = () => {
  const capabilities = [
    {
      id: 'lidar',
      title: '3D LiDAR Annotation',
      category: '360° ANNOTATION',
      image: '/3D LiDAR Annotation.jpg',
      delay: 100,
      link: '/3d-lidar-annotation'
    },
    {
      id: 'synthetic',
      title: 'Synthetic Data Generation',
      category: 'DATA SIMULATION',
      image: '/Synthetic Data Generation.jpg',
      delay: 300,
      link: '/synthetic-data'
    },
    {
      id: 'gan',
      title: 'GAN-based Simulation',
      category: 'MODEL REFINEMENT',
      image: '/GAN-based Simulation.jpg',
      delay: 500,
      link: '/gan-simulation'
    },
    {
      id: 'training',
      title: 'AI Model Training',
      category: 'ENGINEERING',
      image: '/AI Model Training.jpg',
      delay: 700,
      link: '/model-training'
    }
  ]

  return (
    <div className="elementor-element elementor-element-80b1a80 e-flex e-con-boxed e-con e-parent e-lazyloaded responsive-padding">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-4da79d3 e-con-full e-flex e-con e-child">
          <div className="elementor-element elementor-element-262555e e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-addd7af e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-166d076 e-con-full e-flex e-con e-child">
                <div className="elementor-element elementor-element-064eaf1 e-con-full e-flex e-con e-child" style={{ textAlign: 'left', borderLeft: '3px solid #00d084', paddingLeft: '30px' }}>
                  <div className="elementor-element elementor-element-09850c6 elementor-widget elementor-widget-heading animated fadeInUp">
                    <div className="elementor-widget-container">
                      <h2 className="elementor-heading-title responsive-title" style={{ fontSize: '42px', fontWeight: '800', marginBottom: '20px' }}>Core Capabilities</h2>
                    </div>
                  </div>
                  <div className="elementor-element elementor-element-2c2865c elementor-widget elementor-widget-heading">
                    <div className="elementor-widget-container">
                      <h2 className="elementor-heading-title responsive-subtitle" style={{ color: '#888', fontSize: '20px', maxWidth: '800px', lineHeight: '1.6', marginBottom: '40px' }}>
                        We leverage advanced computer vision, simulation mechanisms, and precision data engineering to build high-fidelity training inputs for autonomous and intelligent systems.
                      </h2>
                    </div>
                  </div>
                </div>
              </div>

              <div className="elementor-element elementor-element-c83a167 e-con-full e-flex e-con e-child" style={{ marginTop: '40px' }}>
                <div className="elementor-element elementor-element-5c7c579 e-grid e-con-full e-con e-child responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                  {capabilities.map((cap) => (
                    <Link to={cap.link} key={cap.id} className="elementor-element e-con-full e-flex e-con e-child animated fadeInUp" style={{ 
                      textDecoration: 'none',
                      backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.8)), url('${cap.image}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      minHeight: '300px',
                      borderRadius: '15px',
                      padding: '30px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      animationDelay: `${cap.delay}ms`,
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      <div className="elementor-widget-container" style={{ position: 'relative', zIndex: 2 }}>
                        <p style={{ color: '#aaa', fontSize: '12px', fontWeight: 'bold', marginBottom: '5px', letterSpacing: '2px' }}>{cap.category}</p>
                        <h2 className="elementor-heading-title" style={{ color: '#fff', fontSize: '24px', margin: '0', fontWeight: '700' }}>{cap.title}</h2>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              
              <div className="elementor-element elementor-element-96f8a04 elementor-align-center elementor-widget elementor-widget-elementskit-button animated fadeInUp" style={{ marginTop: '60px', textAlign: 'center' }}>
                <div className="ekit-wid-con">
                  <div className="ekit-btn-wraper">
                    <Link to="/ai-data-services" className="elementskit-btn" style={{ padding: '12px 28px', backgroundColor: '#00d084', color: '#000', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block' }}>
                      Explore More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services
