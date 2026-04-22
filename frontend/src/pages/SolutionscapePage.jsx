import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Banner from '../components/Banner'

const SolutionscapePage = () => {
  const industries = [
    {
      title: 'Automotive',
      linkSubpage: 'Intelligent Mobility Systems',
      desc: 'Enabling intelligent mobility through high-quality perception data and simulation-driven AI training.',
      path: '/automotive',
      image: '/Automotive.jpg'
    },
    {
      title: 'Smart Cities',
      linkSubpage: 'Urban Intelligence Systems',
      desc: 'Driving urban intelligence through AI-powered monitoring, analysis, and infrastructure optimization.',
      path: '/smart-cities',
      image: '/Smart City.jpg'
    },
    {
      title: 'Robotics',
      linkSubpage: 'Autonomous Robotics Intelligence',
      desc: 'Building perception-driven robotic systems capable of interacting with dynamic environments.',
      path: '/robotics',
      image: '/Robotics.jpg'
    },
    {
      title: 'Healthcare',
      linkSubpage: 'AI-Powered Healthcare Systems',
      desc: 'Enhancing healthcare systems with structured data and AI-driven diagnostic capabilities.',
      path: '/healthcare',
      image: '/Healthcare.jpg'
    }
  ]

  const howWeDeliver = [
    'Domain-specific dataset design',
    'Integration of synthetic and real-world data',
    'Simulation-based edge-case handling',
    'AI models optimized for real-world conditions',
    'Continuous performance improvement'
  ]

  const capabilities = [
    { title: '3D LiDAR annotation', desc: 'for spatial intelligence' },
    { title: 'Synthetic data', desc: 'for scalability' },
    { title: 'GAN-based simulation', desc: 'for realism' },
    { title: 'AI model training', desc: 'for deployment' }
  ]

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Manrope", sans-serif', width: '100%', overflowX: 'hidden' }}>
      <Header />
      
      <Banner 
        title="Industries Solutions" 
        subtitle="Strategic industry solutions driven by precision data and domain expertise."
        bgImage="/solutions banner.jpg"
      />

      {/* Hero Content Replacer Section */}
      <div style={{ padding: '100px 0', maxWidth: '1200px', margin: '0 auto', textAlign: 'center', paddingLeft: '20px', paddingRight: '20px' }}>
         <h3 className="hero-main-title" style={{ fontSize: '56px', fontWeight: '800', lineHeight: '1.2', marginBottom: '30px', maxWidth: '1000px', margin: '0 auto 30px' }}>
           AI Solutions Engineered for <br/><span style={{ color: '#00d084' }}>Industry-Specific</span> Intelligence
         </h3>
         <p style={{ fontSize: '22px', color: '#888', lineHeight: '1.8', maxWidth: '850px', margin: '0 auto' }}>
           We apply advanced data annotation, synthetic data generation, and AI engineering to solve complex challenges across high-impact industries.
         </p>
      </div>

      {/* Overview Section */}
      <div className="responsive-padding" style={{ padding: '80px 0', backgroundColor: '#080808' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '80px', alignItems: 'flex-start', padding: '0 20px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 500px' }}>
            <h3 className="responsive-title" style={{ fontSize: '42px', fontWeight: '800', marginBottom: '30px' }}>Overview</h3>
            <p className="responsive-subtitle" style={{ fontSize: '18px', color: '#bbb', lineHeight: '1.8', marginBottom: '40px' }}>
              Solutionscape represents how our core capabilities are translated into real-world industry solutions. Each industry presents unique data challenges, and we design tailored pipelines that combine precision data, simulation, and AI models to deliver measurable outcomes.
            </p>
            <div className="responsive-flex" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
               {['Scalable', 'Accurate', 'Industry-aligned', 'Deployment-ready'].map((item, idx) => (
                 <span key={idx} style={{ padding: '8px 20px', backgroundColor: '#111', border: '1px solid #333', borderRadius: '50px', color: '#00d084', fontWeight: 'bold', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>{item}</span>
               ))}
            </div>
          </div>
        </div>
      </div>

      {/* Industries We Transform Section */}
      <div className="responsive-padding" style={{ padding: '120px 0', maxWidth: '1200px', margin: '0 auto', paddingLeft: '20px', paddingRight: '20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h3 className="responsive-title" style={{ fontSize: '48px', fontWeight: '800' }}>Industries We Transform</h3>
        </div>

        <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '25px', marginTop: '20px' }}>
          {industries.map((ind, index) => (
            <Link to={ind.path} key={index} className="animated-card" style={{ 
              textDecoration: 'none',
              backgroundColor: '#111', 
              borderRadius: '20px', 
              border: '1px solid #222', 
              transition: 'all 0.3s ease', 
              display: 'flex', 
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}>
              <div style={{ height: '220px', overflow: 'hidden' }}>
                <img src={ind.image} alt={ind.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                     onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                     onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
              </div>
              <div style={{ padding: '30px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h4 className="mobile-card-title" style={{ color: '#fff', fontSize: '22px', fontWeight: '800', marginBottom: '15px' }}>{ind.title}</h4>
                <p className="mobile-card-text" style={{ color: '#aaa', fontSize: '15px', lineHeight: '1.6', flexGrow: 1, marginBottom: '25px' }}>{ind.desc}</p>
                
                <div style={{ color: '#fff', display: 'flex', alignItems: 'center', fontSize: '13px', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {ind.linkSubpage} <span style={{ marginLeft: '10px', color: '#00d084' }}>⟶</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* How We Deliver Value & Cross-Industry */}
      <div className="responsive-padding" style={{ padding: '100px 0', backgroundColor: '#080808' }}>
        <div className="responsive-flex" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '40px', padding: '0 20px' }}>
          
          <div style={{ flex: '1', backgroundColor: '#111', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222' }}>
            <h3 className="mobile-card-title" style={{ fontSize: '26px', fontWeight: '800', marginBottom: '30px', color: '#00d084', lineHeight: 1.3 }}>How We Deliver Value</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {howWeDeliver.map((val, index) => (
                <li key={index} style={{ fontSize: '15px', marginBottom: '15px', display: 'flex', alignItems: 'flex-start', color: '#bbb', lineHeight: '1.6' }}>
                  <span style={{ color: '#00d084', marginRight: '15px', fontSize: '18px', lineHeight: 1.1 }}>✦</span>
                  {val}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ flex: '1', backgroundColor: '#111', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222' }}>
             <h3 className="mobile-card-title" style={{ fontSize: '26px', fontWeight: '800', marginBottom: '20px', lineHeight: 1.3 }}>Capabilities</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {capabilities.map((cap, index) => (
                  <div key={index} style={{ padding: '15px', backgroundColor: '#050505', borderLeft: '4px solid #00d084', borderRadius: '0 10px 10px 0' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '5px', color: '#fff' }}>{cap.title}</h4>
                    <p style={{ fontSize: '13px', color: '#888', margin: 0 }}>{cap.desc}</p>
                  </div>
                ))}
             </div>
          </div>

        </div>
      </div>

      {/* Call to Action Section */}
      <div className="responsive-padding" style={{ padding: '80px 20px', textAlign: 'center' }}>
         <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 40px', backgroundColor: '#00d084', borderRadius: '40px', color: '#000' }}>
          <h4 className="responsive-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '20px', lineHeight: '1.4' }}>Interested in specialized industry solutions?</h4>
          <p style={{ fontSize: '18px', marginBottom: '35px', opacity: 0.8 }}>We can build tailored data pipelines to solve your specific AI challenges.</p>
          <Link to="/connect" style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center', transition: 'transform 0.3s' }} onMouseOver={e=>e.currentTarget.style.transform='scale(1.05)'} onMouseOut={e=>e.currentTarget.style.transform='scale(1)'}>
            Let's Connect
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default SolutionscapePage
