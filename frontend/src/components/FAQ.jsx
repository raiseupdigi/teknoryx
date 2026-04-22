import React from 'react'

const FAQ = () => {
  return (
    <div className="elementor-element elementor-element-b315bdd e-flex e-con-boxed e-con e-parent e-lazyloaded responsive-padding" data-id="b315bdd" data-element_type="container" data-e-type="container">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-5d2694b e-con-full e-flex e-con e-child responsive-flex" style={{ display: 'flex', gap: '60px' }}>
          <div className="elementor-element elementor-element-052a555 e-con-full e-flex e-con e-child" style={{ flex: '1.2' }}>
            <div className="elementor-element elementor-element-f94d276 e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-0be1169 elementor-widget elementor-widget-text-editor">
                <div className="elementor-widget-container">
                  <p style={{ color: '#00d084', fontWeight: 'bold' }}>009</p>
                </div>
              </div>
              <div className="elementor-element elementor-element-5e580e5 elementor-widget elementor-widget-heading" style={{ marginBottom: '15px' }}>
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title" style={{ fontSize: '14px', color: '#888', textTransform: 'uppercase', letterSpacing: '4px' }}>question</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-4eeca9e elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title responsive-title" style={{ fontSize: '42px', fontWeight: '800', lineHeight: '1.2', marginBottom: '40px' }}>Frequently Asked Questions</h2>
                </div>
              </div>
            </div>
            <div className="jkit-accordion style-default">
              {[
                { q: "What is data annotation?", a: "Data annotation is the process of labeling data to make it understandable for machine learning models, ensuring they can accurately identify objects and patterns." },
                { q: "How do you ensure data quality?", a: "We use a multi-stage validation process involving expert human-in-the-loop reviews and advanced quality control algorithms." },
                { q: "Can you handle complex LiDAR data?", a: "Yes, we specialize in high-precision 3D LiDAR point cloud annotation for autonomous systems and spatial analytics." },
                { q: "What sectors do you serve?", a: "We provide AI data engineering and model training services for Automotive, Robotics, Smart Cities, and Healthcare." }
              ].map((item, idx) => (
                <div key={idx} style={{ marginBottom: '20px', borderBottom: '1px solid #222', paddingBottom: '20px' }}>
                  <h4 style={{ color: '#fff', fontSize: '18px', fontWeight: '600', marginBottom: '10px' }}>Q: {item.q}</h4>
                  <p style={{ color: '#888', fontSize: '15px', lineHeight: '1.6' }}>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="elementor-element elementor-element-0460d3d e-con-full e-flex e-con e-child" style={{ flex: '0.8' }}>
            <div className="elementor-element elementor-element-50b284e elementor-widget elementor-widget-image">
              <div className="elementor-widget-container">
                <img decoding="async" src="/assets/A-beautiful-mountainous-landscape-with-a-clear-blue-sky.jpg" alt="FAQ" style={{ width: '100%', borderRadius: '20px', filter: 'grayscale(0.5)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQ
