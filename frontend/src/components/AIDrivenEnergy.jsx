import React from 'react'
import { Link } from 'react-router-dom'

const AIDrivenEnergy = () => {
  return (
    <div className="cta-section elementor-element elementor-element-ce8eb73 e-flex e-con-boxed e-con e-parent e-lazyloaded responsive-padding" data-id="ce8eb73" data-element_type="container" data-e-type="container" style={{ padding: '0', backgroundColor: '#000' }}>
      <div className="e-con-inner" style={{ padding: '0' }}>
        <div className="elementor-element elementor-element-f1b268f e-con-full e-flex e-con e-child" data-id="f1b268f" data-element_type="container" data-e-type="container">
          
          <div className="elementor-element elementor-element-692795f e-con-full e-flex e-con e-child responsive-padding" data-id="692795f" data-element_type="container" data-e-type="container" style={{ 
            padding: '60px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            backgroundColor: 'transparent',
            width: '100%',
            borderTop: '1px solid #111'
          }}>
            
            <div className="elementor-element elementor-element-2f98642 e-con-full e-flex e-con e-child" style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>
              <div className="elementor-element elementor-element-df8da32 elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title" style={{ color: '#00d084', fontSize: '16px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '25px' }}>
                    Partner with us
                  </h2>
                </div>
              </div>
              
              <div className="elementor-element elementor-element-cd3a1d1 elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title responsive-title" style={{ color: '#fff', fontSize: '56px', fontWeight: '800', lineHeight: '1.2', marginBottom: '50px', textShadow: '0 5px 15px rgba(0,0,0,0.5)' }}>
                    Build intelligent systems <br className="mobile-hide" /> powered by reliable data.
                  </h2>
                </div>
              </div>

              <div className="elementor-element elementor-element-6031182 elementor-align-center elementor-widget elementor-widget-elementskit-button">
                <div className="ekit-wid-con">
                  <div className="ekit-btn-wraper">
                    <Link to="/connect" className="elementskit-btn" style={{ 
                      padding: '12px 30px', 
                      fontSize: '16px', 
                      fontWeight: 'bold',
                      backgroundColor: '#00d084',
                      color: '#000',
                      borderRadius: '50px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      transition: 'all 0.3s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: 'none',
                      textDecoration: 'none'
                    }}>
                    Let's Connect
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default AIDrivenEnergy
