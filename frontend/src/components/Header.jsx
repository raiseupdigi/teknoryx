import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSubMenu, setActiveSubMenu] = useState(null)
  const location = useLocation()
  const isHome = location.pathname === '/'

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    setActiveSubMenu(null)
  }

  const toggleSubMenu = (e, name) => {
    e.preventDefault()
    setActiveSubMenu(activeSubMenu === name ? null : name)
  }

  const navLinks = [
    { name: 'Home', link: '/' },
    { 
      name: 'AI & Data Services', 
      link: '/ai-data-services',
      subLinks: [
        { name: '3D LiDAR Annotation', link: '/3d-lidar-annotation' },
        { name: 'Synthetic Data', link: '/synthetic-data' },
        { name: 'GAN Simulation', link: '/gan-simulation' },
        { name: 'AI Model Training', link: '/model-training' }
      ]
    },
    { 
      name: 'Industries Solutions', 
      link: '/industries-solutions',
      subLinks: [
        { name: 'Automotive', link: '/automotive' },
        { name: 'Smart Cities', link: '/smart-cities' },
        { name: 'Robotics', link: '/robotics' },
        { name: 'Healthcare', link: '/healthcare' }
      ]
    },
    { name: 'Our Stories', link: '/our-stories' },
    { name: 'Career', link: '/career' },
    { name: 'Connect', link: '/connect' },
  ]

  return (
    <div className="ekit-template-content-markup ekit-template-content-header ekit-template-content-theme-support" style={{
      position: isHome ? 'absolute' : 'relative',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000
    }}>
      <div data-elementor-type="wp-post" data-elementor-id="57" className="elementor elementor-57">
        <div className="elementor-element elementor-element-09dcdb7 e-con-full e-flex e-con e-parent e-lazyloaded" data-id="09dcdb7" data-element_type="container" data-e-type="container" data-settings='{"background_background":"classic"}' style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          minHeight: '90px', 
          padding: '0 40px', 
          transition: 'all 0.3s', 
          backgroundColor: isHome ? 'transparent' : '#000', 
          borderBottom: isHome ? 'none' : '1px solid #111' 
        }}>
          
          {/* Logo Area */}
          <div className="elementor-element" style={{ flexShrink: 0 }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <span className="responsive-logo" style={{ fontSize: '26px', fontWeight: '900', color: '#fff', letterSpacing: '3px' }}>TEKNORYX</span>
            </Link>
          </div>

          {/* Navigation Area */}
          <div className="elementor-element" style={{ display: 'flex', alignItems: 'center' }}>
            <nav className="ekit-wid-con" style={{ display: 'flex', alignItems: 'center' }}>
                  
                  {/* Desktop Menu */}
                  <div className="desktop-nav">
                    <ul id="menu-navbar" className="elementskit-navbar-nav" style={{ 
                      display: 'flex', 
                      listStyle: 'none', 
                      padding: 0, 
                      margin: 0, 
                      alignItems: 'center'
                    }}>
                      {navLinks.map((item) => (
                        <li key={item.name} className={`menu-item nav-item ${item.subLinks ? 'nav-item-dropdown' : ''}`} style={{ margin: '0 8px', position: 'relative' }}>
                          <Link to={item.link} style={{ fontSize: '13px', fontWeight: '600', color: '#fff', textDecoration: 'none', whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {item.name} {item.subLinks && <span style={{ fontSize: '10px', marginLeft: '5px' }}>▼</span>}
                          </Link>
                          {item.subLinks && (
                            <div className="dropdown-menu">
                              {item.subLinks.map(sub => (
                                <Link key={sub.name} to={sub.link} className="dropdown-link">{sub.name}</Link>
                              ))}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Hamburger Button */}
                  <button onClick={toggleMenu} className="elementskit-menu-hamburger ekit-menu-toggler mobile-show" type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', outline: 'none', padding: '5px' }}>
                    <div style={{ width: '20px', height: '2px', backgroundColor: '#fff', marginBottom: '4px' }}></div>
                    <div style={{ width: '20px', height: '2px', backgroundColor: '#fff', marginBottom: '4px' }}></div>
                    <div style={{ width: '20px', height: '2px', backgroundColor: '#fff' }}></div>
                  </button>

                  {/* Mobile Menu Overlay */}
                  {isMenuOpen && (
                    <div className="mobile-menu-overlay">
                      <button onClick={toggleMenu} className="mobile-menu-close" style={{ position: 'absolute', top: '25px', right: '25px', color: '#fff', fontSize: '24px', background: 'none', border: 'none' }}>✕</button>
                      <div style={{ width: '100%', marginTop: '40px' }}>
                        {navLinks.map((item) => (
                          <div key={item.name} style={{ marginBottom: '18px', width: '100%', textAlign: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                              <Link to={item.link} onClick={toggleMenu} className="mobile-menu-link" style={{ fontSize: '16px', letterSpacing: '2px' }}>
                                {item.name}
                              </Link>
                              {item.subLinks && (
                                <button 
                                  onClick={(e) => toggleSubMenu(e, item.name)} 
                                  style={{ background: 'none', border: 'none', color: '#00d084', fontSize: '14px', cursor: 'pointer', padding: '8px' }}
                                >
                                  {activeSubMenu === item.name ? '▲' : '▼'}
                                </button>
                              )}
                            </div>
                            
                            {item.subLinks && activeSubMenu === item.name && (
                              <div className="mobile-submenu" style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '10px', animation: 'fadeIn 0.3s ease' }}>
                                {item.subLinks.map(sub => (
                                  <Link key={sub.name} to={sub.link} onClick={toggleMenu} className="mobile-submenu-link" style={{ fontSize: '12px', color: '#00d084', letterSpacing: '1px', fontWeight: 'bold' }}>
                                    {sub.name}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </nav>
              </div>
            </div>
          </div>
        </div>
  )
}

export default Header
