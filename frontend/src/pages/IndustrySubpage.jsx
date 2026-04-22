import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Banner from '../components/Banner'

const IndustrySubpage = () => {
  const location = useLocation()
  const path = location.pathname

  const automotiveContent = {
    title: 'Intelligent Mobility Systems',
    subtitle: 'Next-generation automotive systems through precise data & AI',
    icon: '🚗',
    bannerImage: '/automative banner.jpg',
    insideImage: '/automative inside image.jpg',
    overview: 'We enable next-generation automotive systems through high-precision data and AI models designed for autonomous driving and advanced driver-assistance systems (ADAS).',
    challenges: [
      'Complex road environments',
      'Dynamic object detection',
      'Edge-case driving scenarios',
      'Real-time decision-making'
    ],
    solutions: [
      { title: '3D Perception Systems', desc: 'Using LiDAR annotation to create accurate spatial understanding.' },
      { title: 'Scenario Simulation', desc: 'Generating synthetic driving environments to train AI models under diverse conditions.' },
      { title: 'AI Model Training', desc: 'Developing models for detection, tracking, and navigation.' }
    ],
    capabilities: [
      'Object detection (vehicles, pedestrians, obstacles)',
      'Lane and road boundary recognition',
      'Multi-object tracking',
      'Scenario-based simulation'
    ],
    outcomes: [
      'Improved driving safety',
      'Reliable autonomous navigation',
      'Enhanced model accuracy in real-world conditions'
    ],
    workflowTitle: 'How Intelligent Mobility Systems Work',
    workflowIntro: 'Our intelligent mobility solutions follow a structured pipeline that transforms raw sensor data into real-time driving intelligence.',
    workflow: [
      { 
        title: 'Data Acquisition', 
        desc: 'We collect high-quality data from multiple sources including LiDAR, cameras, radar, and onboard sensors.', 
        color: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg> 
      },
      { 
        title: 'Data Processing', 
        desc: 'Raw data is processed and annotated to identify objects, lanes, and road structures.', 
        color: 'linear-gradient(135deg, #232526 0%, #414345 100%)', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg> 
      },
      { 
        title: 'Perception Modeling', 
        desc: 'AI models are trained to detect, classify, and track objects such as vehicles and pedestrians.', 
        color: 'linear-gradient(135deg, #141e30 0%, #243b55 100%)', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg> 
      },
      { 
        title: 'Scenario Simulation', 
        desc: 'We simulate diverse driving conditions and edge cases to validate model behavior.', 
        color: 'linear-gradient(135deg, #000000 0%, #434343 100%)', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M12 18h.01M8 21h8M12 11l4 4-4 4"/></svg> 
      },
      { 
        title: 'Decision & Control', 
        desc: 'Models are integrated into systems that enable navigation, planning, and real-time responses.', 
        color: 'linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 22 21 12 17 2 21 12 2"/></svg> 
      }
    ]
  }

  const smartCitiesContent = {
    title: 'Urban Intelligence Systems',
    subtitle: 'AI-driven solutions enhancing urban infrastructure and safety',
    icon: '🏙',
    bannerImage: '/smart cities banner.jpg',
    insideImage: '/smart cities inside.jpg',
    overview: 'We support smart city initiatives by delivering AI-driven solutions that enhance urban infrastructure, safety, and efficiency.',
    challenges: [
      'Traffic congestion',
      'Public safety monitoring',
      'Infrastructure inefficiencies',
      'Data scalability'
    ],
    solutions: [
      { title: 'AI-Powered Monitoring', desc: 'Using annotated data to enable real-time analysis of urban environments.' },
      { title: 'Predictive Analytics', desc: 'AI models that forecast traffic patterns and infrastructure needs.' },
      { title: 'Simulation-Based Planning', desc: 'Synthetic environments to test urban scenarios before implementation.' }
    ],
    capabilities: [
      'Traffic flow analysis',
      'Object detection in crowded environments',
      'Infrastructure monitoring',
      'Behavioral pattern recognition'
    ],
    outcomes: [
      'Optimized traffic systems',
      'Enhanced public safety',
      'Data-driven urban planning'
    ],
    workflowTitle: 'How Urban Intelligence Systems Work',
    workflowIntro: 'Our urban intelligence systems transform raw city data into actionable insights through a structured pipeline, enabling smarter infrastructure and safer environments.',
    workflow: [
      { 
        title: 'Data Collection', 
        desc: 'We gather data from traffic cameras, IoT sensors, and public systems to capture real-time urban activity.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> 
      },
      { 
        title: 'Processing', 
        desc: 'Collected data is cleaned, structured, and integrated into unified systems for seamless city analysis.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> 
      },
      { 
        title: 'AI Analysis', 
        desc: 'AI models analyze traffic flow, detect anomalies, and identify patterns to generate meaningful insights.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8a3 3 0 0 0-3 3"/></svg> 
      },
      { 
        title: 'Predictive Modeling', 
        desc: 'We forecast traffic trends and urban risks while simulating scenarios to support proactive decisions.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg> 
      },
      { 
        title: 'Decision Support', 
        desc: 'Processed insights enable real-time actions for traffic control, safety, and urban planning.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg> 
      }
    ]
  }

  const roboticsContent = {
    title: 'Autonomous Robotics Intelligence',
    subtitle: 'Perception-driven systems for complex interactions',
    icon: '🤖',
    bannerImage: '/robotics banner.jpg',
    insideImage: '/robotics inside.jpg',
    overview: 'We enable robotics systems to perceive, interpret, and interact with complex environments through advanced data and AI engineering.',
    challenges: [
      'Environment variability',
      'Object interaction complexity',
      'Real-time perception',
      'Navigation accuracy'
    ],
    solutions: [
      { title: 'Perception Modeling', desc: 'High-quality annotation for object recognition and environment mapping.' },
      { title: 'Simulation Training', desc: 'Synthetic environments for robotic learning and testing.' },
      { title: 'AI Optimization', desc: 'Training models for adaptive and intelligent behavior.' }
    ],
    capabilities: [
      'Object recognition and classification',
      'Motion prediction',
      'Spatial mapping',
      'Interaction modeling'
    ],
    outcomes: [
      'Improved robotic accuracy',
      'Enhanced adaptability',
      'Reliable real-world performance'
    ],
    workflowTitle: 'How Autonomous Robotics Intelligence Systems Work',
    workflowIntro: 'Our robotics intelligence systems combine perception, learning, and control to enable machines to operate autonomously in complex and dynamic environments.',
    workflow: [
      { 
        title: 'Sensor Acquisition', 
        desc: 'Robots collect real-time data from cameras, LiDAR, and depth sensors to understand their surroundings.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M20 12h2"/><path d="M2 12h2"/><path d="m19.07 4.93-.71.71"/><path d="m5.64 18.36-.71.71"/><path d="m18.36 18.36.71.71"/><path d="m4.93 4.93.71.71"/></svg> 
      },
      { 
        title: 'Environment Mapping', 
        desc: 'Captured data is processed to create spatial maps and structured representations for accurate navigation.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg> 
      },
      { 
        title: 'Perception & Logic', 
        desc: 'AI models identify objects, track movements, and interpret interactions within the dynamic environment.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg> 
      },
      { 
        title: 'Simulated Training', 
        desc: 'Systems are trained in simulated environments to handle diverse scenarios before real-world deployment.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m9 8 3 3 3-3"/></svg> 
      },
      { 
        title: 'Intelligent Control', 
        desc: 'The system translates insights into actions, enabling robots to navigate and respond intelligently.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg> 
      }
    ]
  }

  const healthcareContent = {
    title: 'AI-Powered Healthcare Systems',
    subtitle: 'High-quality AI models for diagnostics and imaging',
    icon: '🏥',
    bannerImage: '/healthcare banner.jpg',
    insideImage: '/healthcare inside.jpg',
    overview: 'We support healthcare innovation through high-quality data and AI models designed for diagnostics, imaging, and decision support.',
    challenges: [
      'Data sensitivity and privacy',
      'Limited labeled datasets',
      'High accuracy requirements',
      'Complex medical imaging'
    ],
    solutions: [
      { title: 'Medical Data Annotation', desc: 'Precise labeling of imaging data for AI training.' },
      { title: 'Synthetic Data for Healthcare', desc: 'Generating privacy-compliant datasets for model development.' },
      { title: 'AI Diagnostic Models', desc: 'Training models for detection and analysis of medical conditions.' }
    ],
    capabilities: [
      'Medical image annotation',
      'Pattern detection in imaging data',
      'Data augmentation using GANs',
      'AI-assisted diagnostics'
    ],
    outcomes: [
      'Improved diagnostic accuracy',
      'Faster analysis',
      'Scalable healthcare AI solutions'
    ],
    workflowTitle: 'How AI-Powered Healthcare Systems Work',
    workflowIntro: 'Our healthcare AI systems transform medical data into actionable insights through a structured pipeline, enabling accurate diagnostics and faster analysis.',
    workflow: [
      { 
        title: 'Data Collection', 
        desc: 'We collect diverse healthcare data including medical images and records from clinical systems.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v10M7 12h10"/></svg> 
      },
      { 
        title: 'Processing', 
        desc: 'Medical data is cleaned, structured, and precisely annotated to ensure high-quality inputs for AI training.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> 
      },
      { 
        title: 'Pattern Detection', 
        desc: 'AI models are trained to identify patterns, detect anomalies, and assist in diagnosing conditions.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m-3-3h6"/></svg> 
      },
      { 
        title: 'Clinical Testing', 
        desc: 'Models are rigorously validated against clinical standards to ensure reliability, safety, and compliance.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg> 
      },
      { 
        title: 'Decision Support', 
        desc: 'AI systems are integrated into workflows to assist doctors with diagnostics and treatment planning.', 
        color: '#111', 
        icon: <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00d084" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> 
      }
    ]
  }

  const contentMap = {
    '/automotive': automotiveContent,
    '/intelligent-mobility-systems': automotiveContent,
    '/smart-cities': smartCitiesContent,
    '/urban-intelligence-systems': smartCitiesContent,
    '/robotics': roboticsContent,
    '/autonomous-robotics-intelligence': roboticsContent,
    '/healthcare': healthcareContent,
    '/ai-powered-healthcare-systems': healthcareContent
  }

  const page = contentMap[path] || automotiveContent

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Manrope", sans-serif', width: '100%', overflowX: 'hidden' }}>
      <Header />
      
      <Banner 
        title={page.title} 
        subtitle={page.subtitle}
        bgImage={page.bannerImage || "/assets/service-bg.jpg"}
      />

      {/* Overview & Core Challenges */}
      <div style={{ padding: '100px 0', maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '60px', alignItems: 'center', paddingLeft: '20px', paddingRight: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 500px' }}>
          <h3 style={{ fontSize: '48px', fontWeight: '800', lineHeight: '1.2', marginBottom: '30px' }}>
            <span style={{ color: '#00d084' }}>{page.title.split(' ')[0]}</span> {page.title.split(' ').slice(1).join(' ')}
          </h3>
          <p style={{ fontSize: '20px', color: '#888', lineHeight: '1.8', marginBottom: '40px' }}>
            {page.overview}
          </p>

          <div style={{ padding: '30px', backgroundColor: '#111', borderRadius: '20px', borderLeft: '4px solid #00d084' }}>
            <h4 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '20px', color: '#fff' }}>Key Challenges We Solve</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              {page.challenges.map((challenge, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', color: '#bbb', fontSize: '15px' }}>
                  <span style={{ color: '#00d084', marginRight: '10px' }}>✗</span> {challenge}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ flex: '1 1 450px', display: 'flex', justifyContent: 'center' }}>
           {page.insideImage ? (
             <img src={page.insideImage} alt={page.title} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', border: '1px solid #333' }} />
           ) : (
             <div style={{ fontSize: '220px', filter: 'grayscale(0.5) opacity(0.8)', mixBlendMode: 'screen' }}>{page.icon}</div>
           )}
        </div>
      </div>

      {/* Our Solutions Section */}
      <div style={{ padding: '100px 0', backgroundColor: '#050505' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <h3 style={{ fontSize: '42px', fontWeight: '800', marginBottom: '60px', textAlign: 'center' }}>Our Solutions</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {page.solutions.map((sol, index) => (
              <div key={index} className="animated-card" style={{ padding: '40px 30px', backgroundColor: '#111', borderRadius: '20px', border: '1px solid #222', transition: 'all 0.3s ease' }}
                onMouseOver={e => e.currentTarget.style.borderColor = '#00d084'}
                onMouseOut={e => e.currentTarget.style.borderColor = '#222'}
              >
                <div style={{ width: '50px', height: '50px', backgroundColor: '#00d084', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontSize: '24px', fontWeight: 'bold', marginBottom: '25px' }}>
                  {index + 1}
                </div>
                <h4 style={{ color: '#fff', fontSize: '22px', fontWeight: '800', marginBottom: '15px' }}>{sol.title}</h4>
                <p style={{ color: '#888', fontSize: '16px', lineHeight: '1.6', margin: 0 }}>{sol.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Capabilities & Outcomes */}
      <div style={{ padding: '100px 0', backgroundColor: '#080808' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '50px', padding: '0 20px', flexWrap: 'wrap' }}>
          
          {/* Capabilities */}
          <div style={{ flex: '1 1 450px', backgroundColor: '#111', padding: '60px 40px', borderRadius: '30px', border: '1px solid #222' }}>
            <h3 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '40px', color: '#00d084' }}>Core Capabilities</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {page.capabilities.map((cap, index) => (
                <li key={index} style={{ fontSize: '18px', marginBottom: '25px', display: 'flex', alignItems: 'flex-start', color: '#bbb' }}>
                  <span style={{ color: '#00d084', marginRight: '20px', fontSize: '20px', lineHeight: 1 }}>✦</span>
                  {cap}
                </li>
              ))}
            </ul>
          </div>

          {/* Outcomes */}
          <div style={{ flex: '1 1 450px', backgroundColor: '#111', padding: '60px 40px', borderRadius: '30px', border: '1px solid #222' }}>
            <h3 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '40px' }}>Measurable Outcomes</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {page.outcomes.map((outcome, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', backgroundColor: '#050505', padding: '20px', borderRadius: '15px', border: '1px solid #333' }}>
                  <div style={{ color: '#00d084', fontSize: '24px', marginRight: '20px' }}>✓</div>
                  <h4 style={{ color: '#ddd', fontSize: '18px', fontWeight: '600', margin: 0 }}>{outcome}</h4>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Dynamic Workflow Section (Disney-style) */}
      {page.workflow && (
        <div className="responsive-padding" style={{ padding: '120px 0', backgroundColor: '#000' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
              <h2 className="responsive-title" style={{ fontSize: '42px', fontWeight: '800', marginBottom: '20px' }}>{page.workflowTitle}</h2>
              <p className="responsive-subtitle" style={{ fontSize: '18px', color: '#888', maxWidth: '800px', margin: '0 auto' }}>{page.workflowIntro}</p>
            </div>

            <div className="responsive-flex" style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'nowrap', paddingTop: '20px', overflowX: 'auto', paddingBottom: '40px' }}>
              {page.workflow.map((step, idx) => (
                <div key={idx} className="workflow-card-wrapper" style={{ 
                  flex: '0 0 220px',
                  height: '320px',
                  perspective: '1000px'
                }}>
                  {/* Card Base */}
                  <div className="workflow-card-base" style={{ 
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    background: '#111',
                    borderRadius: '24px',
                    padding: '40px 25px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
                    border: '1px solid #222',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    cursor: 'default'
                  }}>
                    {/* Icon Inside */}
                    <div className="internal-icon" style={{ 
                      fontSize: '60px',
                      marginBottom: '30px',
                      color: '#00d084',
                      filter: 'drop-shadow(0 5px 10px rgba(0,208,132,0.2))',
                      transition: 'all 0.4s ease'
                    }}>
                      {step.icon}
                    </div>

                    <h4 style={{ color: '#fff', fontSize: '18px', fontWeight: '800', marginBottom: '15px', lineHeight: '1.2' }}>{step.title}</h4>
                    <p style={{ color: '#888', fontSize: '12px', lineHeight: '1.6', margin: 0 }}>{step.desc}</p>
                    
                    {/* Step Number Badge */}
                    <div style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '12px', fontWeight: 'bold', color: 'rgba(255,255,255,0.1)' }}>0{idx + 1}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <style dangerouslySetInnerHTML={{ __html: `
            .workflow-card-wrapper:hover .workflow-card-base { 
              transform: translateY(-15px) rotateX(5deg) scale(1.02); 
              border-color: #00d084;
              box-shadow: 0 25px 50px rgba(0, 208, 132, 0.15);
              background: #161616;
            }
            .workflow-card-wrapper:hover .internal-icon {
              transform: scale(1.1) translateY(-5px);
              filter: drop-shadow(0 10px 20px rgba(0,208,132,0.4));
            }
            .responsive-flex::-webkit-scrollbar { display: none; }
            @media (max-width: 1024px) {
              .responsive-flex { justify-content: flex-start; padding-left: 20px; padding-right: 20px; }
            }
          `}} />
        </div>
      )}

      {/* Call to Action Section */}
      <div className="responsive-padding" style={{ padding: '80px 20px', textAlign: 'center', backgroundColor: '#000' }}>
         <div style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 40px', backgroundColor: '#00d084', borderRadius: '40px', color: '#000' }}>
          <h4 className="responsive-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '20px', lineHeight: '1.4' }}>Ready to advance your {page.title}?</h4>
          <p style={{ fontSize: '18px', marginBottom: '35px', opacity: 0.8 }}>Join leading organizations using our precision data and AI engineering to solve complex challenges.</p>
          <Link to="/connect" style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center', transition: 'transform 0.3s' }} onMouseOver={e=>e.currentTarget.style.transform='scale(1.05)'} onMouseOut={e=>e.currentTarget.style.transform='scale(1)'}>
            Let's Connect
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default IndustrySubpage
