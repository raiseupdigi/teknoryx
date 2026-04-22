import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const ConnectPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    requirement: '',
    message: ''
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      // Automatically detect if we are running locally or on a live server
      const apiUrl = window.location.hostname === 'localhost' 
        ? 'http://localhost:8000/contact.php' 
        : '/contact.php';

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        setStatus({ type: 'success', message: result.message })
        setFormData({
          name: '',
          email: '',
          company: '',
          requirement: '',
          message: ''
        })
      } else {
        setStatus({ type: 'error', message: result.message || 'Something went wrong.' })
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Connection error. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: '"Manrope", sans-serif', width: '100%', overflowX: 'hidden' }}>
      <Header />
      
      {/* Hero Section */}
      <div className="responsive-padding" style={{ 
        position: 'relative', 
        padding: '160px 20px 100px', 
        textAlign: 'center', 
        backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4), #000), url("/connect page banner.jpg")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        borderBottom: '1px solid #111'
      }}>
         <h2 style={{ fontSize: '14px', color: '#00d084', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '20px' }}>CONNECT WITH US</h2>
         <h1 className="responsive-title" style={{ fontSize: '64px', fontWeight: '900', lineHeight: '1.2', maxWidth: '1000px', margin: '0 auto 30px' }}>
           Let's Explore How We Can <br/><span style={{ color: '#00d084' }}>Support Your Objectives</span>
         </h1>
      </div>

      {/* Overview Section */}
      <div className="responsive-padding" style={{ padding: '80px 20px', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <p className="responsive-subtitle" style={{ fontSize: '22px', color: '#aaa', lineHeight: '1.8' }}>
          Connect with us to explore how our data and AI solutions can support your business objectives. Our team works closely with you to understand your requirements and deliver tailored solutions.
        </p>
      </div>

      {/* Main Content Layout */}
      <div className="responsive-padding" style={{ padding: '0 20px 120px', maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '60px', flexWrap: 'wrap' }}>
        <div className="responsive-flex" style={{ display: 'flex', gap: '60px', width: '100%' }}>
          
          {/* Contact Form Details */}
          <div style={{ flex: '1.2', backgroundColor: '#111', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222' }}>
            <h3 className="mobile-card-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '20px', color: '#00d084' }}>Get in Touch</h3>
            <p className="mobile-card-text" style={{ fontSize: '18px', color: '#aaa', lineHeight: '1.6', marginBottom: '40px' }}>
              Share your requirements with us, and our team will get back to you with the right approach and solutions.
            </p>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleSubmit}>
              <div className="responsive-flex" style={{ display: 'flex', gap: '20px' }}>
                 <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Name" style={{ flex: '1', padding: '18px 25px', backgroundColor: '#050505', border: '1px solid #222', borderRadius: '15px', color: '#fff', fontSize: '16px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
                 <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Email" style={{ flex: '1', padding: '18px 25px', backgroundColor: '#050505', border: '1px solid #222', borderRadius: '15px', color: '#fff', fontSize: '16px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
              </div>
              <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Company" style={{ width: '100%', padding: '18px 25px', backgroundColor: '#050505', border: '1px solid #222', borderRadius: '15px', color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box' }} />
              <input type="text" name="requirement" value={formData.requirement} onChange={handleChange} placeholder="Project Requirement" style={{ width: '100%', padding: '18px 25px', backgroundColor: '#050505', border: '1px solid #222', borderRadius: '15px', color: '#fff', fontSize: '16px', outline: 'none', boxSizing: 'border-box' }} />
              <textarea name="message" value={formData.message} onChange={handleChange} required placeholder="Message" rows="5" style={{ width: '100%', padding: '18px 25px', backgroundColor: '#050505', border: '1px solid #222', borderRadius: '15px', color: '#fff', fontSize: '16px', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }}></textarea>
              
              {status.message && (
                <div style={{ padding: '15px', borderRadius: '10px', backgroundColor: status.type === 'success' ? 'rgba(0, 208, 132, 0.1)' : 'rgba(255, 0, 0, 0.1)', color: status.type === 'success' ? '#00d084' : '#ff4d4d', fontSize: '14px' }}>
                  {status.message}
                </div>
              )}

              <button type="submit" disabled={loading} style={{ padding: '12px 28px', backgroundColor: loading ? '#555' : '#00d084', color: '#000', borderRadius: '50px', fontWeight: 'bold', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', marginTop: '10px', transition: 'all 0.3s ease' }}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Business Details & Closing Sidebar */}
          <div style={{ flex: '0.8', display: 'flex', flexDirection: 'column', gap: '40px' }}>
            
            <div style={{ backgroundColor: '#050505', padding: '40px 30px', borderRadius: '30px', border: '1px solid #222' }}>
              <h3 className="mobile-card-title" style={{ fontSize: '28px', fontWeight: '800', marginBottom: '20px' }}>Business Details</h3>
              <p className="mobile-card-text" style={{ fontSize: '16px', color: '#888', lineHeight: '1.6', marginBottom: '30px' }}>
                Reach out to us directly through the following channels.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                <div>
                  <span style={{ display: 'block', fontSize: '12px', color: '#00d084', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '5px', fontWeight: 'bold' }}>Business Email</span>
                  <span style={{ fontSize: '16px', color: '#fff' }}>contact@teknoryx.com</span>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '12px', color: '#00d084', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '5px', fontWeight: 'bold' }}>Phone Number</span>
                  <span style={{ fontSize: '16px', color: '#fff' }}>+1 (555) 123-4567</span>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '12px', color: '#00d084', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '5px', fontWeight: 'bold' }}>Office Location</span>
                  <span style={{ fontSize: '16px', color: '#fff' }}>123 Innovation Drive, Tech City, TX 75001</span>
                </div>
              </div>
            </div>

            <div style={{ padding: '30px', borderRadius: '30px', border: '1px solid #222', backgroundImage: 'radial-gradient(circle at top left, #003a24, #000)' }}>
               <p className="mobile-card-text" style={{ fontSize: '18px', color: '#fff', fontWeight: 'bold', lineHeight: '1.6', margin: 0 }}>
                 "We are committed to supporting your AI journey—from data preparation to deployment-ready systems."
               </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="responsive-padding" style={{ padding: '80px 20px', textAlign: 'center', backgroundColor: '#000' }}>
         <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 40px', backgroundColor: '#00d084', borderRadius: '40px', color: '#000' }}>
          <h4 className="responsive-title" style={{ fontSize: '32px', fontWeight: '800', marginBottom: '20px', lineHeight: '1.4' }}>Ready to start your AI journey?</h4>
          <p style={{ fontSize: '18px', marginBottom: '35px', opacity: 0.8 }}>Our team is ready to help you build the data foundation for your next-generation systems.</p>
          <Link to="/connect" style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center', transition: 'transform 0.3s' }} onMouseOver={e=>e.currentTarget.style.transform='scale(1.05)'} onMouseOut={e=>e.currentTarget.style.transform='scale(1)'}>
            Let's Connect
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default ConnectPage
