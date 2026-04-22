import React from 'react'
import Header from '../components/Header'
import VerticalNav from '../components/VerticalNav'

import Hero from '../components/Hero'
import Introduction from '../components/Introduction'
import Services from '../components/Services'
import Philosophy from '../components/Philosophy'
import Portfolio from '../components/Portfolio'
import AIDrivenEnergy from '../components/AIDrivenEnergy'
import Footer from '../components/Footer'

const HomePage = () => {
  return (
    <div className="tk-template-kit-export">
      {/* Side Navigation */}
      <VerticalNav />

      {/* Header Section */}
      <Header />

      {/* Main Content Section */}
      <div data-elementor-type="wp-post" data-elementor-id="5" className="elementor elementor-5">
        <section id="hero">
          <Hero />
        </section>
        <section id="introduction">
          <Introduction />
        </section>
        <section id="services">
          <Services />
        </section>
        <section id="portfolio">
          <Portfolio />
        </section>

        <section id="philosophy">
          <Philosophy />
        </section>
        <section id="ai-driven-energy">
          <AIDrivenEnergy />
        </section>
      </div>

      {/* Footer Section */}
      <div className="ekit-template-content-markup ekit-template-content-footer ekit-template-content-theme-support" id="connect">
        <div data-elementor-type="wp-post" data-elementor-id="4" className="elementor elementor-4">
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default HomePage
