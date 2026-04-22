import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Banner from '../components/Banner'

const DetailedServicePage = () => {
  const location = useLocation()
  const path = location.pathname

  const contentMap = {
    '/3d-lidar-annotation': {
      title: '3D LiDAR Annotation',
      subtitle: 'Precision labeling for 3D point cloud data.',
      headerImage: '/3D LiDAR Annotation.jpg',
      bgImage: '/3D LiDAR Annotation banner.jpg',
      overview: '3D LiDAR annotation is critical for enabling machines to understand spatial environments. We provide highly accurate point cloud annotation services that power perception systems in autonomous and intelligent applications.',
      offerIntro: 'We process complex LiDAR datasets and transform raw point cloud data into structured, high-quality annotations that power accurate and reliable AI models for real-world environments.',
      offers: [
        { 
          title: 'Point Cloud Labeling', 
          icon: 'cloud',
          desc: 'We accurately label raw 3D point cloud data to identify objects and spatial structures within complex environments. This forms the foundation for building reliable perception systems.' 
        },
        { 
          title: 'Object Classification', 
          icon: 'tag',
          desc: 'Our annotation pipelines classify key objects such as vehicles, pedestrians, and obstacles, enabling AI systems to recognize and respond to dynamic real-world scenarios.' 
        },
        { 
          title: '3D Bounding Boxes & Cuboids', 
          icon: 'box',
          desc: 'We create precise 3D bounding boxes to define object dimensions and positions in space, ensuring better spatial understanding for autonomous systems.' 
        },
        { 
          title: 'Semantic & Instance Segmentation', 
          icon: 'grid',
          desc: 'We segment point cloud data at both semantic and instance levels, allowing AI models to differentiate between object categories and individual entities.' 
        },
        { 
          title: 'Lane, Road & Boundary Detection', 
          icon: 'road',
          desc: 'We annotate road structures including lanes, curbs, and boundaries to support navigation systems in understanding driving environments with high accuracy.' 
        },
        { 
          title: 'Temporal Tracking Across Frames', 
          icon: 'activity',
          desc: 'We track objects consistently across multiple frames, enabling AI systems to understand motion, predict behavior, and improve real-time decision-making.' 
        }
      ],
      approachIntro: 'We combine advanced annotation technologies with expert-driven workflows to ensure accuracy, consistency, and scalability across all LiDAR datasets.',
      approach: [
        {
          title: 'Multi-layer Annotation Workflow',
          desc: 'We apply structured, multi-layer annotation processes that capture detailed spatial and contextual information, ensuring comprehensive data representation.'
        },
        {
          title: 'Frame-by-Frame Validation',
          desc: 'Every frame is carefully reviewed and validated to eliminate inconsistencies and maintain high precision across large-scale datasets.'
        },
        {
          title: 'Consistency Checks Across Sequences',
          desc: 'We perform cross-frame validation to ensure object continuity and labeling consistency throughout entire data sequences.'
        },
        {
          title: 'Scalable Annotation Pipelines',
          desc: 'Our workflows are designed to handle large volumes of data efficiently, enabling faster turnaround without compromising quality.'
        }
      ],
      benefits: [
        'Enhanced spatial awareness for AI systems',
        'Improved object detection accuracy',
        'Better performance in dynamic environments',
        'Reliable perception for autonomous systems'
      ],
      applications: [
        'Autonomous vehicles',
        'Robotics navigation',
        'Smart traffic systems',
        'Urban infrastructure monitoring'
      ]
    },
    '/synthetic-data': {
      title: 'Synthetic Data Generation',
      subtitle: 'Photorealistic data generation at scale.',
      headerImage: '/Synthetic Data Generation.jpg',
      bgImage: '/Synthetic Data Generation banner.jpg',
      overview: 'Synthetic data generation enables scalable AI training by creating artificial datasets that replicate real-world scenarios without the limitations of traditional data collection.',
      offerIntro: 'We create high-quality synthetic datasets that replicate real-world environments, enabling AI systems to train, adapt, and perform reliably across diverse and complex scenarios.',
      offers: [
        {
          title: 'Simulated Environments for Data Generation',
          icon: 'sphere',
          desc: 'We design realistic virtual environments that mimic real-world conditions, allowing AI models to learn without relying solely on physical data collection.'
        },
        {
          title: 'Scenario-Based Dataset Creation',
          icon: 'map',
          desc: 'We generate targeted datasets based on specific use cases, ensuring models are trained for relevant and high-impact scenarios.'
        },
        {
          title: 'Controlled Variation in Lighting & Weather',
          icon: 'sun',
          desc: 'Our simulations introduce controlled variations such as lighting changes, weather conditions, and environmental dynamics to improve model robustness.'
        },
        {
          title: 'Balanced Datasets for Model Training',
          icon: 'scale',
          desc: 'We ensure datasets are well-balanced across different classes and scenarios, reducing bias and improving overall model performance.'
        },
        {
          title: 'Privacy-Compliant Data Generation',
          icon: 'shield',
          desc: 'Synthetic data eliminates privacy concerns by generating artificial datasets that do not rely on sensitive real-world information.'
        },
        {
          title: 'Automated Ground-Truth Positioning',
          icon: 'zap',
          desc: 'We provide precise, automatically generated ground-truth labels, ensuring high accuracy and consistency across datasets.'
        }
      ],
      approachIntro: 'We combine simulation technologies and AI-driven workflows to generate scalable, diverse, and high-quality synthetic datasets tailored to real-world challenges.',
      approach: [
        {
          title: 'Custom Scenario Design',
          desc: 'We build tailored simulation scenarios based on specific project requirements, ensuring datasets align with real-world use cases.'
        },
        {
          title: 'Edge-Case Simulation',
          desc: 'We generate rare and complex scenarios that are difficult to capture in real life, helping models learn to handle critical situations effectively.'
        },
        {
          title: 'Integration with Real Data',
          desc: 'We combine synthetic and real-world datasets to create hybrid training data that improves accuracy and generalization.'
        },
        {
          title: 'Continuous Dataset Refinement',
          desc: 'We continuously refine datasets based on model feedback, ensuring improved performance over time and across deployments.'
        }
      ],
      benefits: [
        'Eliminates dependency on real-world data collection',
        'Enables rapid dataset scaling',
        'Covers rare and critical scenarios',
        'Reduces operational costs'
      ],
      applications: [
        'Autonomous driving simulations',
        'Robotics training environments',
        'Smart city analytics',
        'Healthcare imaging datasets'
      ]
    },
    '/gan-simulation': {
      title: 'GAN-based Simulation',
      subtitle: 'Advanced generative modeling for edge cases.',
      headerImage: '/GAN-based Simulation.jpg',
      bgImage: '/GAN-based Simulation banner.jpg',
      overview: 'GAN-based simulation uses advanced generative models to create highly realistic data environments for AI training and testing.',
      offerIntro: 'We leverage advanced GAN architectures to generate realistic and diverse datasets that improve AI model performance across complex and dynamic environments.',
      offers: [
        {
          title: 'Realistic Image & Environment Generation',
          icon: 'image',
          desc: 'We create highly realistic synthetic images and environments that closely replicate real-world conditions, enabling more effective model training.'
        },
        {
          title: 'Data Augmentation using GANs',
          icon: 'layers',
          desc: 'Our GAN models expand existing datasets by generating variations, helping improve model accuracy and reduce overfitting.'
        },
        {
          title: 'Simulation of Complex Real-World Conditions',
          icon: 'wind',
          desc: 'We simulate challenging scenarios such as occlusions, lighting variations, and environmental complexity to prepare models for real-world deployment.'
        },
        {
          title: 'Training Datasets for Vision-Based AI Systems',
          icon: 'eye',
          desc: 'We generate large-scale datasets optimized for computer vision tasks such as detection, segmentation, and tracking.'
        },
        {
          title: 'Edge-Case Scenario Generation',
          icon: 'alert',
          desc: 'We create rare and critical scenarios that are difficult to capture in real life, ensuring models are trained for high-risk and unexpected situations.'
        },
        {
          title: 'Domain Adaptation for Model Stability',
          icon: 'fast-forward',
          desc: 'We help models adapt across different environments and datasets, improving generalization and reducing performance gaps.'
        }
      ],
      approachIntro: 'Our approach combines generative modeling, simulation design, and continuous feedback loops to produce high-quality datasets that evolve with model performance.',
      approach: [
        {
          title: 'Model-Driven Data Generation',
          desc: 'We use GAN architectures to generate data tailored to specific model requirements, ensuring relevance and accuracy.'
        },
        {
          title: 'Scenario Diversity Enhancement',
          desc: 'We introduce a wide range of variations across environments, objects, and conditions to improve model robustness.'
        },
        {
          title: 'Continuous Model Feedback Loops',
          desc: 'We refine generated datasets based on model performance insights, enabling continuous improvement.'
        },
        {
          title: 'Integration with Training Pipelines',
          desc: 'We seamlessly integrate synthetic data into existing AI training workflows, ensuring smooth deployment and scalability.'
        }
      ],
      benefits: [
        'Improves model generalization',
        'Enhances realism in training data',
        'Enables advanced simulation capabilities',
        'Supports edge-case learning'
      ],
      applications: [
        'Autonomous vehicle perception systems',
        'Robotics vision systems',
        'Healthcare imaging enhancement',
        'Smart surveillance systems'
      ]
    },
    '/model-training': {
      title: 'AI Model Training',
      subtitle: 'End-to-end AI training and validation.',
      headerImage: '/AI Model Training.jpg',
      bgImage: '/AI Model Training banner.jpg',
      overview: 'AI model training is where data is transformed into intelligence. We develop, train, and optimize models that are designed for real-world deployment and performance.',
      offerIntro: 'We design and train high-performance AI models tailored to real-world applications, ensuring accuracy, scalability, and deployment readiness.',
      offers: [
        {
          title: 'End-to-End Model Development',
          icon: 'cpu',
          desc: 'We build AI models from the ground up, covering data preparation, architecture design, training, and optimization for production-ready systems.'
        },
        {
          title: 'Computer Vision Model Training',
          icon: 'maximize',
          desc: 'We develop advanced vision models for tasks such as object detection, segmentation, and tracking across diverse environments.'
        },
        {
          title: 'Multi-Modal AI Systems',
          icon: 'workflow',
          desc: 'We create models that integrate multiple data types, including images, text, and sensor data, enabling more intelligent and contextual decision-making.'
        },
        {
          title: 'Model Evaluation and Validation',
          icon: 'bar-chart',
          desc: 'We rigorously test models using structured validation frameworks to ensure accuracy, reliability, and performance under real-world conditions.'
        },
        {
          title: 'Continuous Learning Pipelines',
          icon: 'refresh',
          desc: 'We implement pipelines that allow models to continuously learn and improve from new data, ensuring long-term adaptability.'
        },
        {
          title: 'Real-Time Performance Optimization',
          icon: 'trending-up',
          desc: 'We optimize models for speed and efficiency, enabling real-time inference and seamless performance in production environments.'
        }
      ],
      approachIntro: 'Our approach focuses on building robust, scalable AI systems through iterative development, performance monitoring, and deployment-focused optimization.',
      approach: [
        {
          title: 'Data-Driven Model Design',
          desc: 'We design models based on data characteristics and use-case requirements, ensuring strong foundations for performance and scalability.'
        },
        {
          title: 'Iterative Training and Validation',
          desc: 'We follow an iterative process of training, testing, and refining models to continuously improve accuracy and reliability.'
        },
        {
          title: 'Performance Benchmarking',
          desc: 'We evaluate models against industry benchmarks and real-world scenarios to ensure consistent and measurable performance.'
        },
        {
          title: 'Optimization for Deployment Environments',
          desc: 'We fine-tune models for specific deployment environments, ensuring efficiency, scalability, and seamless integration.'
        }
      ],
      benefits: [
        'High model accuracy and reliability',
        'Faster training cycles',
        'Scalable and adaptable AI systems',
        'Deployment-ready solutions'
      ],
      applications: [
        'Autonomous navigation systems',
        'Robotics intelligence',
        'Smart city monitoring',
        'Healthcare diagnostics'
      ]
    }
  }

  const page = contentMap[path] || contentMap['/3d-lidar-annotation']

  const renderIcon = (iconName) => {
    const props = {
      width: "32",
      height: "32",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };

    switch (iconName) {
      case 'cloud': return <svg {...props}><path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2-1.5-3.5-3.5-4C18 7 15.5 5 12.5 5 10 5 8 6.5 7.5 8.5 5 9 3 11 3 13.5 3 16 5 18 7.5 18M9 19v-3M12 19v-3M15 19v-3" /></svg>;
      case 'tag': return <svg {...props}><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2zM7 7h.01" /></svg>;
      case 'box': return <svg {...props}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>;
      case 'grid': return <svg {...props}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>;
      case 'road': return <svg {...props}><path d="M3 21h18M5 21v-2a7 7 0 0 1 7-7 7 7 0 0 1 7 7v2M9 12V3M15 12V3" /></svg>;
      case 'activity': return <svg {...props}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>;
      case 'sphere': return <svg {...props}><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" /></svg>;
      case 'map': return <svg {...props}><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" /></svg>;
      case 'sun': return <svg {...props}><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>;
      case 'scale': return <svg {...props}><path d="M16 16s3-2 3-5M8 16s-3-2-3-5" /><line x1="12" y1="3" x2="12" y2="21" /><line x1="3" y1="7" x2="21" y2="7" /></svg>;
      case 'shield': return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
      case 'zap': return <svg {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>;
      case 'image': return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>;
      case 'layers': return <svg {...props}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>;
      case 'wind': return <svg {...props}><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" /></svg>;
      case 'eye': return <svg {...props}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>;
      case 'alert': return <svg {...props}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>;
      case 'fast-forward': return <svg {...props}><polygon points="13 19 22 12 13 5 13 19" /><polygon points="2 19 11 12 2 5 2 19" /></svg>;
      case 'cpu': return <svg {...props}><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="15" x2="23" y2="15" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="15" x2="4" y2="15" /></svg>;
      case 'maximize': return <svg {...props}><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" /></svg>;
      case 'workflow': return <svg {...props}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><path d="M10 6.5h4M14 17.5H10" /><path d="M17.5 10v4M6.5 14v-4" /></svg>;
      case 'bar-chart': return <svg {...props}><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" /></svg>;
      case 'refresh': return <svg {...props}><path d="M23 4v6h-6M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></svg>;
      case 'trending-up': return <svg {...props}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>;
      default: return <svg {...props}><polyline points="20 6 9 17 4 12" /></svg>;
    }
  }

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Manrope", sans-serif', width: '100%', overflowX: 'hidden' }}>
      <Header />
      
      <Banner 
        title={page.title} 
        subtitle={page.subtitle}
        bgImage={page.bgImage}
      />

      {/* Overview Section */}
      <div className="responsive-padding" style={{ padding: '100px 0', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="responsive-flex" style={{ display: 'flex', gap: '80px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 500px', padding: '0 20px' }}>
            <h3 className="responsive-title" style={{ fontSize: '48px', fontWeight: '800', lineHeight: '1.2', marginBottom: '30px' }}>
              <span style={{ color: '#00d084' }}>{page.title}</span> Intelligence
            </h3>
            <p className="responsive-subtitle" style={{ fontSize: '20px', color: '#888', lineHeight: '1.8' }}>
              {page.overview}
            </p>
          </div>
          <div style={{ flex: '0 0 35%', display: 'flex', justifyContent: 'center', minWidth: '300px', padding: '0 20px' }}>
             <img src={page.headerImage} alt={page.title} style={{ width: '100%', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', filter: 'grayscale(0.2) contrast(1.1)' }} />
          </div>
        </div>
      </div>

      {/* What We Offer Section */}
      <div className="responsive-padding" style={{ padding: '100px 0', backgroundColor: '#080808' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 className="responsive-title" style={{ fontSize: '42px', fontWeight: '800', marginBottom: '25px' }}>What We Offer</h2>
            {page.offerIntro && <p className="responsive-subtitle" style={{ fontSize: '18px', color: '#888', maxWidth: '800px', margin: '0 auto' }}>{page.offerIntro}</p>}
          </div>
          
          <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {page.offers.map((offer, index) => (
              <div key={index} className="animated-card" style={{ 
                padding: '40px 30px', 
                backgroundColor: '#111', 
                borderRadius: '20px', 
                border: '1px solid #222', 
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
                onMouseOver={e => {
                  e.currentTarget.style.borderColor = '#00d084';
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.backgroundColor = '#161616';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,208,132,0.1)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.borderColor = '#222';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.backgroundColor = '#111';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ 
                  marginBottom: '25px', 
                  width: '60px', 
                  height: '60px', 
                  backgroundColor: '#1a1a1a', 
                  borderRadius: '16px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  border: '1px solid #333'
                }}>
                  {renderIcon(typeof offer === 'object' ? offer.icon : null)}
                </div>
                <h4 style={{ color: '#fff', fontSize: '20px', fontWeight: '700', marginBottom: '15px' }}>{typeof offer === 'string' ? offer : offer.title}</h4>
                {typeof offer === 'object' && <p style={{ color: '#888', fontSize: '15px', lineHeight: '1.6' }}>{offer.desc}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Approach Section with Fey-style UI */}
      <div className="responsive-padding" style={{ padding: '120px 0', maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <h3 className="responsive-title" style={{ fontSize: '48px', fontWeight: '800', marginBottom: '60px', textAlign: 'center' }}>Our Approach</h3>
          
          <div className="approach-accordion" style={{ display: 'flex', gap: '15px', height: '480px', width: '100%' }}>
             {page.approach.map((item, index) => (
               <div key={index} className="accordion-item" style={{ 
                 flex: index === 0 ? '4' : '1.5', 
                 backgroundColor: '#111', 
                 borderRadius: '24px', 
                 overflow: 'hidden', 
                 position: 'relative',
                 transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                 cursor: 'pointer',
                 border: '1px solid #222',
                 padding: '40px 25px'
               }}
               onMouseEnter={(e) => {
                 const items = document.querySelectorAll('.accordion-item');
                 items.forEach(el => el.style.flex = '1.5');
                 e.currentTarget.style.flex = '4';
                 e.currentTarget.style.borderColor = '#00d084';
                 e.currentTarget.style.backgroundColor = '#151515';
               }}
               onMouseLeave={(e) => {
                 e.currentTarget.style.borderColor = '#222';
                 e.currentTarget.style.backgroundColor = '#111';
               }}
               >
                 <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ color: '#00d084', fontSize: '13px', fontWeight: 'bold', marginBottom: '15px', letterSpacing: '2px' }}>STEP 0{index + 1}</div>
                    <h4 className="accordion-title" style={{ 
                      fontSize: '22px', 
                      fontWeight: '800', 
                      color: '#fff', 
                      marginBottom: '20px',
                      lineHeight: '1.3',
                      transition: 'all 0.4s'
                    }}>{typeof item === 'string' ? item : item.title}</h4>
                    
                    <div className="accordion-desc" style={{ 
                      color: '#888', 
                      fontSize: '15px', 
                      lineHeight: '1.6', 
                      opacity: index === 0 ? 1 : 0, 
                      transition: 'opacity 0.4s',
                      maxWidth: '450px',
                      overflow: 'hidden'
                    }}>
                      {typeof item === 'object' && item.desc}
                    </div>
                 </div>
               </div>
             ))}
          </div>

          <style dangerouslySetInnerHTML={{ __html: `
            .accordion-item:hover .accordion-desc { opacity: 1 !important; }
            @media (max-width: 900px) {
              .approach-accordion { flex-direction: column !important; height: auto !important; }
              .accordion-item { flex: none !important; min-height: 180px !important; }
              .accordion-desc { opacity: 1 !important; }
            }
          `}} />
      </div>

      {/* Benefits & Applications Section */}
      <div className="responsive-padding" style={{ padding: '100px 0', backgroundColor: '#080808' }}>
        <div className="responsive-flex" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '40px', padding: '0 20px', flexWrap: 'wrap' }}>
          
          <div style={{ flex: '1 1 400px', backgroundColor: '#111', padding: '60px 40px', borderRadius: '30px', border: '1px solid #222' }}>
            <h3 className="responsive-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '40px', color: '#00d084' }}>Key Benefits</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {page.benefits.map((benefit, index) => (
                <li key={index} style={{ fontSize: '18px', marginBottom: '25px', display: 'flex', alignItems: 'flex-start', color: '#bbb' }}>
                  <span style={{ color: '#00d084', marginRight: '20px', fontSize: '20px', lineHeight: 1 }}>✦</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ flex: '1 1 400px', backgroundColor: '#111', padding: '60px 40px', borderRadius: '30px', border: '1px solid #222' }}>
            <h3 className="responsive-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '40px' }}>Industry Applications</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {page.applications.map((app, index) => (
                <li key={index} style={{ fontSize: '18px', marginBottom: '25px', paddingBottom: '25px', borderBottom: index < page.applications.length - 1 ? '1px dashed #333' : 'none', color: '#bbb' }}>
                  {app}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Call to Action */}
      <div className="responsive-padding" style={{ padding: '80px 20px', textAlign: 'center', backgroundColor: '#000' }}>
         <div style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 20px', backgroundColor: '#00d084', borderRadius: '40px', color: '#000' }}>
          <h4 className="responsive-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '20px', lineHeight: '1.4' }}>Ready to optimize with {page.title}?</h4>
          <Link to="/connect" style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px', marginTop: '20px', textAlign: 'center' }}>
            Let's Connect
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default DetailedServicePage
