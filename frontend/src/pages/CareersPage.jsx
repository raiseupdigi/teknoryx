import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Banner from '../components/Banner'
import { Link } from 'react-router-dom'

const CareersPage = () => {
  const values = [
    {
      title: 'Innovation-First',
      desc: 'We push the boundaries of AI by solving complex data problems that others avoid.',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m11.5 12.5-4-4L3 13.5V17h3.5l5-5Z" />
          <path d="M19.5 4.5 15.5 8.5" />
          <path d="m14 10 2 2" />
          <path d="m17.5 13.5-3-3" />
          <path d="M11 11.5 5 17.5" />
          <path d="m6 16.5 1-1" />
          <path d="m9 13.5 1-1" />
          <path d="M16 3h5v5" />
          <path d="m12 12 9-9" />
        </svg>
      )
    },
    {
      title: 'Precision-Driven',
      desc: 'Quality is at the heart of everything we do, from data sets to AI model optimization.',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      )
    },
    {
      title: 'Human-Centric AI',
      desc: 'We believe technology should serve people, and we build AI that is ethical and impactful.',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
          <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
          <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </svg>
      )
    }
  ]

  const roles = [
    {
      title: 'AI Data Engineer',
      type: 'Full-time',
      location: 'Remote / Hybrid',
      desc: 'Join our team to design and optimize high-fidelity data pipelines for autonomous systems.'
    },
    {
      title: 'Computer Vision Specialist',
      type: 'Full-time',
      location: 'Hyderabad, India',
      desc: 'Develop advanced image and LiDAR processing algorithms for next-gen AI models.'
    },
    {
      title: 'Quality Assurance Lead',
      type: 'Contract',
      location: 'Remote',
      desc: 'Oversee the human-in-the-loop validation process for mission-critical datasets.'
    }
  ]

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Manrope", sans-serif', width: '100%', overflowX: 'hidden' }}>
      <Header />
      
      <Banner 
        title="Careers" 
        subtitle="Be part of the team building the future of intelligent systems."
        bgImage="/career banner.jpg"
      />

      {/* Hero Text */}
      <div className="responsive-padding" style={{ padding: '100px 20px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
         <h1 className="responsive-title" style={{ fontSize: '56px', fontWeight: '800', lineHeight: '1.2', marginBottom: '30px' }}>
           Join the <span style={{ color: '#00d084' }}>Teknoryx</span> Team
         </h1>
         <p className="responsive-subtitle" style={{ fontSize: '20px', color: '#aaa', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
           We are looking for passionate individuals who want to work at the intersection of data and intelligence. Help us deliver high-quality AI solutions for high-impact industries.
         </p>
      </div>

      {/* Values Section */}
      <div className="responsive-padding" style={{ padding: '80px 20px', backgroundColor: '#050505' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
           <h2 style={{ fontSize: '42px', fontWeight: '800', textAlign: 'center', marginBottom: '60px' }}>What We Value</h2>
           <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
             {values.map((val, idx) => (
               <div key={idx} style={{ padding: '40px 30px', backgroundColor: '#111', borderRadius: '30px', border: '1px solid #222', textAlign: 'center' }}>
                 <div style={{ fontSize: '50px', marginBottom: '20px' }}>{val.icon}</div>
                 <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '15px', color: '#00d084' }}>{val.title}</h3>
                 <p style={{ color: '#888', fontSize: '15px', lineHeight: '1.7' }}>{val.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Open Roles Section */}
      <div className="responsive-padding" style={{ padding: '100px 20px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
           <h2 style={{ fontSize: '42px', fontWeight: '800', marginBottom: '20px' }}>Current Openings</h2>
           <p style={{ color: '#bbb', fontSize: '18px', marginBottom: '50px' }}>Don't see a role that fits? We're always looking for talent. Reach out to us.</p>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
             {roles.map((role, idx) => (
               <div key={idx} style={{ padding: '40px', backgroundColor: '#0a0a0a', borderRadius: '25px', border: '1px solid #222', borderLeft: '4px solid #00d084', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                 <div style={{ flex: '1 1 500px' }}>
                    <div style={{ display: 'flex', gap: '15px', marginBottom: '10px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#00d084', textTransform: 'uppercase', letterSpacing: '1px' }}>{role.type}</span>
                      <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#777', textTransform: 'uppercase', letterSpacing: '1px' }}>{role.location}</span>
                    </div>
                    <h3 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '15px' }}>{role.title}</h3>
                    <p style={{ color: '#888', fontSize: '16px', lineHeight: '1.6', margin: 0 }}>{role.desc}</p>
                 </div>
                 <Link to="/connect" style={{ padding: '15px 35px', backgroundColor: '#00d084', color: '#000', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '14px' }}>Apply Now</Link>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="responsive-padding" style={{ padding: '80px 20px', textAlign: 'center', backgroundColor: '#050505' }}>
         <div style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 40px', backgroundColor: '#00d084', borderRadius: '40px', color: '#000' }}>
          <h4 className="responsive-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '20px', lineHeight: '1.4' }}>Ready to shape the future of AI?</h4>
          <p style={{ fontSize: '18px', marginBottom: '35px', opacity: 0.8 }}>Send your CV and portfolio to our recruitment team to be considered for future opportunities.</p>
          <Link to="/connect" style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center' }}>
            Let's Connect
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default CareersPage
