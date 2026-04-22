import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Banner from '../components/Banner'

const ServicePage = () => {
  const location = useLocation()
  const path = location.pathname

  const contentMap = {
    '/intelligence-studio': {
      title: 'Intelligence Studio',
      subtitle: 'The core of our AI capabilities where data is transformed into structured intelligence.',
      intro: 'Transforming raw data into Structured Intelligence',
      desc: 'We combine high-precision annotation, synthetic data engineering, and simulation technologies to create optimized datasets for mission-critical deployment readiness.'
    },
    '/solutionscape': {
      title: 'Solutionscape',
      subtitle: 'Strategic industry solutions driven by precision data and domain expertise.',
      intro: 'Building the future of Industrial AI',
      desc: 'Our Solutionscape framework provides the strategic foundation for implementing AI across automotive, smart cities, and robotics sectors.'
    },
    '/data-foundry': {
      title: 'AI & Data Services',
      subtitle: 'The assembly line of high-quality training data for mission-critical AI.',
      intro: 'Forging Ground-Truth Accuracy',
      desc: 'Through our AI & Data Services, we specialize in large-scale annotation pipelines that transform unstructured sensor data into precise mathematical labels.'
    },
    '/ai-engineering': {
      title: 'AI Engineering',
      subtitle: 'Advanced model training and deployment scaling for real-world environments.',
      intro: 'Precision Model Development',
      desc: 'We bridge the gap between dataset creation and deployment by providing end-to-end AI model engineering and rigorous validation services.'
    },
    '/case-signals': {
      title: 'Case Signals',
      subtitle: 'Identifying trends and signals through deep data analysis and perception.',
      intro: 'Uncovering Actionable Intelligence',
      desc: 'Case Signals provides the analytical depth required to understand complex sensor patterns and optimize real-world perception systems.'
    },
    '/3d-lidar-annotation': {
      title: '3D LiDAR Annotation',
      subtitle: 'Precision labeling for 3D point cloud data.',
      intro: 'Mapping the 3D World',
      desc: 'Expert-led annotation of 3D LiDAR data for autonomous driving, robotics, and spatial computing applications.'
    },
    '/synthetic-data': {
      title: 'Synthetic Data',
      subtitle: 'Photorealistic data generation at scale.',
      intro: 'Simulating Reality',
      desc: 'Generating diverse, edge-case synthetic scenarios to train more robust and capable AI models without privacy concerns.'
    },
    '/gan-simulation': {
      title: 'GAN Simulation',
      subtitle: 'Advanced generative modeling for edge cases.',
      intro: 'Generative Intelligence',
      desc: 'Using Generative Adversarial Networks to simulate rare and complex scenarios, filling the gaps in real-world datasets.'
    },
    '/model-training': {
      title: 'Model Training',
      subtitle: 'End-to-end AI training and validation.',
      intro: 'Engineering Excellence',
      desc: 'Comprehensive training, fine-tuning, and validation services to bring robust AI models from concept to deployment.'
    }
  }

  const pageContent = contentMap[path] || contentMap['/intelligence-studio']

  const differentiators = [
    { title: 'End-to-End AI Lifecycle', text: 'Integrating raw data mapping with precision model building.' },
    { title: 'Synthetic & Real Fusion', text: 'Creating high-fidelity training data via photorealistic engines.' },
    { title: 'Precision Annotation', text: 'Ground-truth quality control by specialized domain experts.' },
    { title: 'Edge-Case Simulation', text: 'Advanced GAN-driven training for high-risk environments.' },
    { title: 'Enterprise Scaling', text: 'Secure and scalable infrastructure for high-velocity AI.' }
  ]

  const pillars = [
    { title: '3D LiDAR Annotation', image: '/3D LiDAR Annotation.jpg', link: '/3d-lidar-annotation' },
    { title: 'Synthetic Data', image: '/Synthetic Data Generation.jpg', link: '/synthetic-data' },
    { title: 'GAN Simulation', image: '/GAN-based Simulation.jpg', link: '/gan-simulation' },
    { title: 'Model Training', image: '/AI Model Training.jpg', link: '/model-training' }
  ]

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Manrope", sans-serif' }}>
      <Header />
      
      {/* Cinematic Banner */}
      <Banner 
        title={pageContent.title} 
        subtitle={pageContent.subtitle}
        bgImage="/Intelligence Studio banner.jpg"
      />

      {/* Intro Section - Ultra Modern */}
      <div className="responsive-padding" style={{ padding: '120px 0', maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '80px', alignItems: 'center' }}>
        <div className="responsive-flex" style={{ display: 'flex', gap: '80px', alignItems: 'center' }}>
          <div style={{ flex: '1' }}>
            <h3 className="responsive-title" style={{ fontSize: '56px', fontWeight: '800', lineHeight: '1.1', marginBottom: '40px' }}>
              {pageContent.intro.split(' ')[0]} {pageContent.intro.split(' ')[1]} <span style={{ color: '#00d084' }}>{pageContent.intro.split(' ').slice(2).join(' ')}</span>
            </h3>
            <p className="responsive-subtitle" style={{ fontSize: '20px', color: '#888', lineHeight: '1.8' }}>
              {pageContent.desc}
            </p>
          </div>
          <div style={{ flex: '0 0 45%', position: 'relative' }}>
            <div style={{ padding: '40px', backgroundColor: '#111', borderRadius: '40px', border: '1px solid #222', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}>
              <img src="/Intelligence Studio.webp" style={{ width: '100%', borderRadius: '20px' }} alt="Intelligence Visualization" />
            </div>
            <div className="mobile-hide" style={{ position: 'absolute', top: '-30px', right: '-30px', width: '100px', height: '100px', border: '2px solid #00d084', opacity: 0.3, borderRadius: '20px' }}></div>
          </div>
        </div>
      </div>

      {/* Differentiators Section - Interactive Glass Cards */}
      <div className="responsive-padding" style={{ padding: '100px 0', backgroundColor: '#080808' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 className="responsive-title" style={{ fontSize: '42px', fontWeight: '800', marginBottom: '25px' }}>What Makes Our <br className="mobile-hide" /> {pageContent.title} Different</h2>
          </div>
          
          <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px' }}>
            {differentiators.map((diff, index) => (
              <div key={index} className="animated-card" style={{ 
                padding: '40px 20px', 
                backgroundColor: '#111',
                borderRadius: '30px',
                border: '1px solid #222',
                textAlign: 'center',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer'
              }}
              onMouseOver={e => {
                e.currentTarget.style.backgroundColor = '#00d084'
                e.currentTarget.children[0].style.color = '#000'
                e.currentTarget.children[1].style.color = '#000'
              }}
              onMouseOut={e => {
                e.currentTarget.style.backgroundColor = '#111'
                e.currentTarget.children[0].style.color = '#fff'
                e.currentTarget.children[1].style.color = '#888'
              }}>
                <h4 style={{ color: '#fff', fontSize: '18px', fontWeight: '800', marginBottom: '15px', lineHeight: '1.3', transition: 'color 0.3s' }}>{diff.title}</h4>
                <p style={{ color: '#888', fontSize: '14px', lineHeight: '1.5', transition: 'color 0.3s' }}>{diff.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Ecosystem - Horizontal Pillar Section */}
      <div className="responsive-padding" style={{ padding: '40px 0 120px 0', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h3 className="responsive-title" style={{ fontSize: '48px', fontWeight: '800', marginBottom: '80px' }}>Our Service Pillars</h3>
        
        <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px' }}>
          {pillars.map((pill, index) => (
            <Link to={pill.link} key={index} style={{ padding: '40px 20px', backgroundColor: '#050505', border: '1px dashed #333', borderRadius: '50px', transition: 'border-color 0.3s ease', textDecoration: 'none', display: 'block', outline: 'none' }}>
              <div style={{ marginBottom: '35px', overflow: 'hidden', borderRadius: '25px', display: 'flex', justifyContent: 'center' }}>
                <img src={pill.image} alt={pill.title} style={{ width: '220px', height: '220px', objectFit: 'contain' }} />
              </div>
              <h4 style={{ color: '#fff', fontSize: '20px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px', margin: 0, transition: 'color 0.3s' }}>{pill.title}</h4>
            </Link>
          ))}
        </div>
        
        <div style={{ marginTop: '80px', padding: '60px 20px', backgroundColor: '#00d084', borderRadius: '40px', color: '#000' }}>
          <h4 className="responsive-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '20px', lineHeight: '1.4' }}>Ready to optimize with {pageContent.title}?</h4>
          <p className="mobile-hide" style={{ fontSize: '18px', fontWeight: '600', marginBottom: '40px', opacity: 0.8 }}>Every service is designed to work independently or as part of a unified AI pipeline.</p>
          <Link to="/connect" style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px', marginTop: '20px' }}>
            Let's Connect
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default ServicePage
