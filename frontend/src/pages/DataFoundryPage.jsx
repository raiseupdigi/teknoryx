import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const DataFoundryPage = () => {

  const dataCollection = [
    'Multi-source data aggregation',
    'Dataset structuring and filtering',
    'Domain-specific data preparation'
  ]

  const annotationWorkflows = [
    '3D point cloud annotation',
    'Object detection and segmentation',
    'Semantic labeling',
    'Temporal tracking across frames'
  ]

  const syntheticData = [
    'Edge-case scenario generation',
    'Dataset balancing',
    'Controlled environment simulations'
  ]

  const qualityAssurance = [
    'Multi-level quality checks',
    'Accuracy benchmarking',
    'Human and automated validation'
  ]

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Manrope", sans-serif', width: '100%', overflowX: 'hidden' }}>
      <Header />
      
      {/* Hero Section */}
      <div className="responsive-padding" style={{ 
        position: 'relative', 
        padding: '160px 20px 120px', 
        textAlign: 'center', 
        backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4), #000), url("/AI & DATA SERVICES 1.jpg")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        borderBottom: '1px solid #222'
      }}>
         <h2 style={{ fontSize: '14px', color: '#00d084', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '20px' }}>AI & DATA SERVICES</h2>
         <h1 className="responsive-title" style={{ fontSize: '64px', fontWeight: '900', lineHeight: '1.1', maxWidth: '900px', margin: '0 auto 30px' }}>
           Transforming Raw Data into <br/><span style={{ color: '#00d084' }}>AI-Ready Intelligence</span>
         </h1>
         <p className="responsive-subtitle" style={{ fontSize: '22px', color: '#ddd', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto 50px' }}>
           We refine, structure, and validate complex datasets to power high-performance AI systems across dynamic environments.
         </p>
         <div className="responsive-flex" style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
           <a href="#capabilities" style={{ display: 'inline-block', padding: '15px 35px', backgroundColor: '#00d084', color: '#000', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', transition: 'all 0.3s ease' }}>Explore Capabilities</a>
         </div>
      </div>

      {/* Overview Section */}
      <div className="responsive-padding" style={{ padding: '100px 20px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <h3 className="responsive-title" style={{ fontSize: '36px', fontWeight: '800', marginBottom: '30px', color: '#fff' }}>The Backbone of Our AI Ecosystem</h3>
        <p className="responsive-subtitle" style={{ fontSize: '18px', color: '#aaa', lineHeight: '1.8' }}>
          AI & Data Services is where unstructured and large-scale data is transformed into structured, reliable datasets. It is designed to handle complex data pipelines with precision, ensuring that every dataset is optimized for training, simulation, and deployment.
        </p>
      </div>

      {/* 4 Core Pillars Grid Section */}
      <div id="capabilities" className="responsive-padding" style={{ padding: '80px 20px 120px', backgroundColor: '#050505' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px' }}>
            
            {/* 1. Data Collection */}
            <div style={{ backgroundColor: '#111', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222', transition: 'transform 0.3s' }}>
              <div style={{ marginBottom: '25px', color: '#00d084' }}>
                <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v10M12 12l-4-4M12 12l4-4M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.878a2 2 0 0 0 1.94-1.515L22 17M2 17h20" />
                </svg>
              </div>
              <h3 className="mobile-card-title" style={{ fontSize: '24px', fontWeight: '800', marginBottom: '20px', color: '#00d084' }}>Data Collection & Curation</h3>
              <p className="mobile-card-text" style={{ fontSize: '15px', color: '#aaa', lineHeight: '1.7', marginBottom: '25px' }}>
                We begin by gathering and organizing data from multiple sources, making raw data usable and relevant for downstream processes.
              </p>
              <h4 style={{ fontSize: '14px', color: '#fff', fontWeight: 'bold', marginBottom: '15px' }}>What this includes:</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {dataCollection.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', color: '#ddd', fontSize: '14px' }}>
                    <span style={{ color: '#00d084', marginRight: '10px' }}>✦</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Annotation Workflows */}
            <div style={{ backgroundColor: '#111', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222', transition: 'transform 0.3s' }}>
              <div style={{ marginBottom: '25px', color: '#00d084' }}>
                <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v8M8 12h8" />
                </svg>
              </div>
              <h3 className="mobile-card-title" style={{ fontSize: '24px', fontWeight: '800', marginBottom: '20px', color: '#00d084' }}>Annotation Workflows</h3>
              <p className="mobile-card-text" style={{ fontSize: '15px', color: '#aaa', lineHeight: '1.7', marginBottom: '25px' }}>
                Data is transformed into machine-understandable formats through carefully designed annotation pipelines and domain expertise.
              </p>
              <h4 style={{ fontSize: '14px', color: '#fff', fontWeight: 'bold', marginBottom: '15px' }}>Key capabilities:</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {annotationWorkflows.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', color: '#ddd', fontSize: '14px' }}>
                    <span style={{ color: '#00d084', marginRight: '10px' }}>✦</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Synthetic Data Integration */}
            <div style={{ backgroundColor: '#111', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222', transition: 'transform 0.3s' }}>
              <div style={{ marginBottom: '25px', color: '#00d084' }}>
                <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <path d="M7 21V3M17 21V3M3 7h18M3 17h18" />
                </svg>
              </div>
              <h3 className="mobile-card-title" style={{ fontSize: '24px', fontWeight: '800', marginBottom: '20px', color: '#00d084' }}>Synthetic Data Integration</h3>
              <p className="mobile-card-text" style={{ fontSize: '15px', color: '#aaa', lineHeight: '1.7', marginBottom: '25px' }}>
                We integrate synthetic data into the pipeline allowing AI models to learn from edge-case scenarios beyond real-world data.
              </p>
              <h4 style={{ fontSize: '14px', color: '#fff', fontWeight: 'bold', marginBottom: '15px' }}>Where it helps most:</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {syntheticData.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', color: '#ddd', fontSize: '14px' }}>
                    <span style={{ color: '#00d084', marginRight: '10px' }}>✦</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Quality Assurance */}
            <div style={{ backgroundColor: '#111', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222', transition: 'transform 0.3s' }}>
              <div style={{ marginBottom: '25px', color: '#00d084' }}>
                <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="mobile-card-title" style={{ fontSize: '24px', fontWeight: '800', marginBottom: '20px', color: '#00d084' }}>Quality Assurance</h3>
              <p className="mobile-card-text" style={{ fontSize: '15px', color: '#aaa', lineHeight: '1.7', marginBottom: '25px' }}>
                Each dataset undergoes multiple validation stages to ensure accuracy, consistency, and completeness for AI training.
              </p>
              <h4 style={{ fontSize: '14px', color: '#fff', fontWeight: 'bold', marginBottom: '15px' }}>Validation layers include:</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {qualityAssurance.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', color: '#ddd', fontSize: '14px' }}>
                    <span style={{ color: '#00d084', marginRight: '10px' }}>✦</span> {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Scalable Pipelines & Value Delivered */}
      <div className="responsive-padding" style={{ padding: '100px 20px', backgroundColor: '#000', borderTop: '1px solid #111' }}>
        <div className="responsive-flex" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '40px' }}>
          
          <div style={{ flex: '1' }}>
            <h3 className="responsive-title" style={{ fontSize: '42px', fontWeight: '800', marginBottom: '25px' }}>Scalable Data Pipelines</h3>
            <p className="responsive-subtitle" style={{ fontSize: '18px', color: '#aaa', lineHeight: '1.8' }}>
              Our infrastructure is built to handle high volumes of data without compromising performance. Automated workflows and cloud-based systems ensure efficient processing and seamless integration with AI engineering pipelines.
            </p>
          </div>

          <div style={{ flex: '1', backgroundColor: '#0a0a0a', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222' }}>
            <h3 className="mobile-card-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '25px', color: '#00d084' }}>Value Delivered</h3>
            <p className="mobile-card-text" style={{ fontSize: '16px', color: '#ddd', lineHeight: '1.8' }}>
              The structured datasets improve model accuracy, accelerate development cycles, and ensure reliable deployment across real-world environments.
            </p>
          </div>

        </div>
      </div>

      {/* Call to Action */}
      <div className="responsive-padding" style={{ padding: '80px 20px', textAlign: 'center', backgroundColor: '#111' }}>
         <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 20px', backgroundColor: '#00d084', borderRadius: '40px', color: '#000' }}>
          <h4 className="responsive-title" style={{ fontSize: '32px', fontWeight: '900', marginBottom: '20px', lineHeight: '1.4' }}>Ready to build a strong data foundation for your AI systems?</h4>
          <Link to="/connect" style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px', marginTop: '20px', fontSize: '14px', transition: 'transform 0.3s' }} onMouseOver={e=>e.currentTarget.style.transform='scale(1.05)'} onMouseOut={e=>e.currentTarget.style.transform='scale(1)'}>
            Let's Connect
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default DataFoundryPage
