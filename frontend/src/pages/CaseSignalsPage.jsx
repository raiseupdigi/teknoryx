import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const CaseSignalsPage = () => {

  const methodology = [
    {
      title: 'Challenge',
      desc: 'Every project begins with understanding complex data requirements and identifying the gaps in existing systems.',
      icon: '1'
    },
    {
      title: 'Approach',
      desc: 'We design tailored workflows that combine annotation, synthetic data generation, and AI model training.',
      icon: '2'
    },
    {
      title: 'Solution',
      desc: 'Structured datasets and optimized AI models are developed to meet specific operational needs.',
      icon: '3'
    },
    {
      title: 'Impact',
      desc: 'The result is a measurable improvement in system performance and efficiency.',
      icon: '4'
    }
  ]

  const outcomes = [
    'Improved accuracy',
    'Reduced training time',
    'Enhanced system reliability'
  ]

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Manrope", sans-serif', width: '100%', overflowX: 'hidden' }}>
      <Header />
      
      {/* Hero Section */}
      <div className="responsive-padding" style={{ 
        position: 'relative', 
        padding: '160px 20px 120px', 
        textAlign: 'center', 
        backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4), #000), url("/our stories.jpg")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        borderBottom: '1px solid #111'
      }}>
         <h1 className="responsive-title" style={{ fontSize: '64px', fontWeight: '900', lineHeight: '1.2', maxWidth: '1000px', margin: '0 auto 30px' }}>
           Delivering Scalable and <br/><span style={{ color: '#00d084' }}>High-Performance Solutions</span>
         </h1>
      </div>

      {/* Overview Section */}
      <div className="responsive-padding" style={{ padding: '80px 20px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <h3 className="responsive-title" style={{ fontSize: '36px', fontWeight: '800', marginBottom: '30px', color: '#fff' }}>Overview</h3>
        <p className="responsive-subtitle" style={{ fontSize: '20px', color: '#aaa', lineHeight: '1.8', marginBottom: '30px' }}>
          Case Signals highlights how our data and AI solutions translate into measurable outcomes through structured data pipelines and intelligent model engineering.
        </p>
      </div>

      {/* Methodology Section */}
      <div className="responsive-padding" style={{ padding: '100px 20px 120px', backgroundColor: '#050505' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
             <h2 className="responsive-title" style={{ fontSize: '42px', fontWeight: '800', marginBottom: '25px' }}>How We Approach Every Project</h2>
             <p className="responsive-subtitle" style={{ fontSize: '18px', color: '#888', maxWidth: '800px', margin: '0 auto' }}>
               We follow a structured methodology to ensure consistency and success across all implementations.
             </p>
          </div>

          <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px' }}>
            {methodology.map((step, index) => (
              <div key={index} style={{ padding: '40px 30px', backgroundColor: '#111', borderRadius: '20px', border: '1px solid #222', position: 'relative', transition: 'all 0.3s ease' }}>
                <div style={{ fontSize: '60px', color: '#00d084', opacity: 0.1, position: 'absolute', top: '20px', right: '30px', fontWeight: '900', lineHeight: 1 }}>{step.icon}</div>
                <h4 className="mobile-card-title" style={{ color: '#fff', fontSize: '26px', fontWeight: '800', marginBottom: '20px', position: 'relative', zIndex: 2 }}>{step.title}</h4>
                <p className="mobile-card-text" style={{ color: '#aaa', fontSize: '15px', lineHeight: '1.7', position: 'relative', zIndex: 2, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Typical Outcomes Section */}
      <div className="responsive-padding" style={{ padding: '80px 20px', backgroundColor: '#000', borderTop: '1px solid #111' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', backgroundColor: '#0a0a0a', padding: '40px 20px', borderRadius: '40px', border: '1px solid #222' }}>
          <h3 className="responsive-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '40px', color: '#00d084' }}>Typical Outcomes</h3>
          <div className="responsive-flex" style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px', margin: '0 auto' }}>
            {outcomes.map((outcome, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', backgroundColor: '#111', padding: '15px 25px', borderRadius: '20px', border: '1px solid #330' }}>
                <span style={{ color: '#00d084', fontSize: '20px', marginRight: '15px' }}>✓</span>
                <span className="mobile-card-text" style={{ fontSize: '18px', fontWeight: '600', color: '#fff' }}>{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="responsive-padding" style={{ padding: '100px 20px', textAlign: 'center', backgroundColor: '#111' }}>
         <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 20px', backgroundColor: '#00d084', borderRadius: '40px', border: '1px solid #222', color: '#000' }}>
          <h4 className="responsive-title" style={{ fontSize: '36px', fontWeight: '900', marginBottom: '30px', lineHeight: '1.4' }}>Explore how our solutions create real-world impact.</h4>
          <div className="responsive-flex" style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link to="/connect" style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '14px', transition: 'transform 0.3s' }} onMouseOver={e=>e.currentTarget.style.transform='scale(1.05)'} onMouseOut={e=>e.currentTarget.style.transform='scale(1)'}>
              View Case Studies
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default CaseSignalsPage
