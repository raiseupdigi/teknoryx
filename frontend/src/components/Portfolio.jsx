import React from 'react'
import { Link } from 'react-router-dom'

const Portfolio = () => {
  const industries = [
    {
      id: 'automotive',
      title: 'Automotive',
      subtitle: 'Intelligent Mobility System',
      description: 'Advanced perception and synthetic data for next-gen autonomous driving environments.',
      image: '/Automotive.jpg',
      link: '/automotive'
    },
    {
      id: 'smart-cities',
      title: 'Smart Cities',
      subtitle: 'Urban Intelligence Systems',
      description: 'High-fidelity infrastructure monitoring and scalable data-driven urban planning.',
      image: '/Smart City.jpg',
      link: '/smart-cities'
    },
    {
      id: 'robotics',
      title: 'Robotics',
      subtitle: 'Autonomous Robotics Intelligence',
      description: 'Human-robot interaction and precise spatial awareness via specialized 3D LiDAR.',
      image: '/Robotics.jpg',
      link: '/robotics'
    },
    {
      id: 'healthcare',
      title: 'Healthcare',
      subtitle: 'AI-Powered Healthcare Systems',
      description: 'Precision data annotation for medical imaging and predictive AI diagnostics.',
      image: '/Healthcare.jpg',
      link: '/healthcare'
    }
  ]

  return (
    <div className="portfolio-industries responsive-padding" style={{ padding: '100px 20px', backgroundColor: '#000' }}>
      <div className="e-con-inner" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'left', marginBottom: '80px' }}>
           <h4 style={{ color: '#00d084', fontSize: '14px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '20px' }}>INDUSTRIES SOLUTIONS</h4>
           <h2 className="responsive-title" style={{ fontSize: '56px', fontWeight: '800', lineHeight: '1.1', maxWidth: '800px', color: '#fff' }}>
             Strategic Solutions Designed for <span style={{ color: '#00d084' }}>High-Impact</span> Sectors
           </h2>
        </div>

        <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px' }}>
          {industries.map((ind, index) => (
            <Link to={ind.link} key={ind.id} className="industry-card" style={{ 
              position: 'relative',
              height: '400px',
              borderRadius: '30px',
              overflow: 'hidden',
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '40px',
              transition: 'transform 0.4s ease'
            }}>
              {/* Background Image */}
              <div style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                backgroundImage: `url('${ind.image}')`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center',
                transition: 'transform 0.6s ease',
                zIndex: 1
              }} className="card-bg"></div>
              
              {/* Gradient Overlay */}
              <div style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                background: 'linear-gradient(to top, rgba(0,0,0,0.95) 10%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)', 
                zIndex: 2 
              }}></div>

              {/* Hover Overlay */}
              <div style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                backgroundColor: 'rgba(0, 208, 132, 0.1)', 
                opacity: 0,
                transition: 'opacity 0.3s ease',
                zIndex: 3 
              }} className="hover-tint"></div>

              {/* Content */}
              <div style={{ position: 'relative', zIndex: 4 }}>
                <h4 style={{ color: '#00d084', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' }}>{ind.subtitle}</h4>
                <h3 className="responsive-title" style={{ color: '#fff', fontSize: '32px', fontWeight: '800', marginBottom: '15px' }}>{ind.title}</h3>
                <p className="mobile-card-text" style={{ color: '#ccc', fontSize: '16px', lineHeight: '1.6', maxWidth: '400px', opacity: 0.8 }}>{ind.description}</p>
                <div style={{ marginTop: '25px', display: 'flex', alignItems: 'center', color: '#fff', fontWeight: 'bold', fontSize: '13px', letterSpacing: '1px' }}>
                  EXPLORE SECTOR <span style={{ marginLeft: '12px', color: '#00d084', fontSize: '18px' }}>⟶</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .industry-card:hover .card-bg { transform: scale(1.1); }
        .industry-card:hover .hover-tint { opacity: 1; }
        .industry-card:hover { transform: translateY(-10px); }
        @media (max-width: 1024px) {
          .industry-card { height: 350px !important; padding: 30px !important; }
        }
      `}} />
    </div>
  )
}

export default Portfolio
