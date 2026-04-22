import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const AIEngineeringPage = () => {

  const capabilities = [
    {
      icon: (
        <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
      ),
      title: 'Model Development',
      desc: 'We design AI models tailored to specific business and industry challenges. Each model is built with a clear understanding of the data, environment, and expected outcomes.',
      subhead: 'Key focus areas:',
      list: [
        'Computer vision systems',
        '3D perception models',
        'Deep learning architectures'
      ]
    },
    {
      icon: (
        <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
      title: 'Model Training',
      desc: 'Using structured and high-quality datasets, we train models to achieve high levels of accuracy and performance. Our training workflows are designed to handle complex scenarios.',
      subhead: 'Training capabilities include:',
      list: [
        'Supervised learning approaches',
        'GAN-based training workflows',
        'Multi-modal data processing'
      ]
    },
    {
      icon: (
        <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3m10.5-4.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM19.5 4.5l-3 3m1.5 12c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM10.5 7.5L7.5 4.5" />
        </svg>
      ),
      title: 'Simulation-Based Training',
      desc: 'To ensure reliability, we incorporate simulation environments into the training process. This allows models to learn from diverse and challenging scenarios before deployment.',
      subhead: 'Where this adds value:',
      list: [
        'Scenario-based learning',
        'Edge-case handling',
        'Virtual environment testing'
      ]
    },
    {
      icon: (
        <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      ),
      title: 'Model Optimization',
      desc: 'Once trained, models are refined to ensure they perform efficiently under real-world conditions. Optimization focuses on improving both accuracy and operational performance.',
      subhead: 'Optimization includes:',
      list: [
        'Hyperparameter tuning',
        'Performance evaluation',
        'Latency reduction'
      ]
    },
    {
      icon: (
        <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m4.5 16.5-1.5 3 3-1.5m-3-10.5L11 11" />
          <path d="M15 7a6 6 0 0 0-6 6c0 2.03 1 3.96 2.53 5.13L11 21l3-1 3 1 .47-2.87C19 16.96 20 15.03 20 13a6 6 0 0 0-6-6Z" />
          <path d="M9 18h10" />
        </svg>
      ),
      title: 'Deployment Readiness',
      desc: 'We prepare AI models for seamless integration into production systems. This ensures that models are not only accurate but also stable and scalable in live environments.',
      subhead: 'Deployment support includes:',
      list: [
        'Model validation',
        'Integration assistance',
        'Continuous improvement pipelines'
      ]
    },
    {
      icon: (
        <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20v-8M6 20v-4M18 20v-12M3 20h18" />
          <path d="m3 3 18 18" />
        </svg>
      ),
      title: 'Performance Monitoring',
      desc: 'Post-deployment, we continuously monitor model and system performance to detect drift and ensure accuracy over time in changing real-world environments.',
      subhead: 'Monitoring focus areas:',
      list: [
        'Model drift detection',
        'Edge-case analytics',
        'Periodic re-training'
      ]
    }
  ]

  const industryApplications = [
    { title: 'Automotive', desc: 'Autonomous navigation and perception systems' },
    { title: 'Smart Cities', desc: 'Predictive monitoring and analytics' },
    { title: 'Robotics', desc: 'Intelligent interaction and movement systems' },
    { title: 'Healthcare', desc: 'AI-assisted diagnostics and imaging' }
  ]

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Manrope", sans-serif', width: '100%', overflowX: 'hidden' }}>
      <Header />
      
      {/* Hero Section */}
      <div className="responsive-padding" style={{ 
        position: 'relative', 
        padding: '160px 20px 120px', 
        textAlign: 'center', 
        backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4), #000), url("/ai engineering.jpg")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        borderBottom: '1px solid #222'
      }}>
         <h2 style={{ fontSize: '14px', color: '#00d084', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '20px' }}>AI ENGINEERING</h2>
         <h1 className="responsive-title" style={{ fontSize: '64px', fontWeight: '900', lineHeight: '1.2', maxWidth: '1000px', margin: '0 auto 30px' }}>
           Transforming Data into <br/><span style={{ color: '#00d084' }}>Intelligent Systems</span>
         </h1>
         <p className="responsive-subtitle" style={{ fontSize: '22px', color: '#ddd', lineHeight: '1.6', maxWidth: '850px', margin: '0 auto 50px' }}>
           We design, train, and optimize AI models that are built to perform reliably in real-world environments.
         </p>
         <div className="responsive-flex" style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
           <Link to="/connect" style={{ display: 'inline-block', padding: '15px 35px', backgroundColor: '#00d084', color: '#000', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', transition: 'all 0.3s ease' }}>Let's Connect</Link>
         </div>
      </div>

      {/* Overview Section */}
      <div className="responsive-padding" style={{ padding: '100px 20px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <h3 className="responsive-title" style={{ fontSize: '36px', fontWeight: '800', marginBottom: '30px', color: '#fff' }}>Overview</h3>
        <p className="responsive-subtitle" style={{ fontSize: '20px', color: '#aaa', lineHeight: '1.8' }}>
          AI Engineering is where data is transformed into intelligent, deployable systems. We design, train, and optimize AI models that are built to perform reliably in real-world environments.
        </p>
      </div>

      {/* 5 Core Pillars Grid Section */}
      <div className="responsive-padding" style={{ padding: '80px 20px 120px', backgroundColor: '#050505' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
            {capabilities.map((cap, index) => (
              <div key={index} style={{ backgroundColor: '#111', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222', transition: 'all 0.3s ease' }}>
                <div style={{ fontSize: '40px', marginBottom: '20px' }}>{cap.icon}</div>
                <h3 className="mobile-card-title" style={{ fontSize: '24px', fontWeight: '800', marginBottom: '20px', color: '#00d084' }}>{cap.title}</h3>
                <p className="mobile-card-text" style={{ fontSize: '15px', color: '#aaa', lineHeight: '1.7', marginBottom: '25px' }}>
                  {cap.desc}
                </p>
                <h4 style={{ fontSize: '14px', color: '#fff', fontWeight: 'bold', marginBottom: '15px' }}>{cap.subhead}</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {cap.list.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', color: '#ddd', fontSize: '14px' }}>
                      <span style={{ color: '#00d084', marginRight: '10px' }}>✦</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Industry Applications */}
      <div className="responsive-padding" style={{ padding: '120px 20px', backgroundColor: '#000', borderTop: '1px solid #111' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '14px', color: '#00d084', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '10px' }}>REAL-WORLD AI</h2>
            <h3 className="responsive-title" style={{ fontSize: '42px', fontWeight: '800', marginBottom: '25px' }}>Industry Applications</h3>
            <p className="responsive-subtitle" style={{ fontSize: '18px', color: '#888', maxWidth: '800px', margin: '0 auto' }}>
              Our AI engineering capabilities are applied across multiple industries, enabling intelligent systems tailored to specific use cases.
            </p>
          </div>
          
          <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px' }}>
            {industryApplications.map((app, index) => (
              <div key={index} style={{ padding: '30px', backgroundColor: '#111', borderRadius: '20px', borderLeft: '4px solid #00d084' }}>
                <h4 style={{ color: '#00d084', fontSize: '20px', fontWeight: '800', marginBottom: '15px' }}>{app.title}</h4>
                <p style={{ color: '#ddd', fontSize: '15px', lineHeight: '1.6', margin: 0 }}>{app.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="responsive-padding" style={{ padding: '100px 20px', textAlign: 'center', backgroundColor: '#111' }}>
         <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 20px', backgroundColor: '#00d084', borderRadius: '40px', color: '#000' }}>
          <h4 className="responsive-title" style={{ fontSize: '32px', fontWeight: '900', marginBottom: '30px', lineHeight: '1.4' }}>Build AI systems that are ready for real-world performance.</h4>
          <div className="responsive-flex" style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/connect" style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '14px', transition: 'transform 0.3s' }} onMouseOver={e=>e.currentTarget.style.transform='scale(1.05)'} onMouseOut={e=>e.currentTarget.style.transform='scale(1)'}>
              Let's Connect
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default AIEngineeringPage
