import React from 'react'

const Banner = ({ title, subtitle, bgImage }) => {
  return (
    <div className="responsive-padding" style={{ 
      width: '100%', 
      minHeight: '300px',
      height: 'auto',
      padding: '100px 0',
      position: 'relative', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      textAlign: 'center',
      backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('${bgImage}')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      overflow: 'hidden'
    }}>
      <div style={{ maxWidth: '1000px', padding: '0 20px', zIndex: 2 }}>
        <h1 className="responsive-title" style={{ 
          fontSize: '72px', 
          fontWeight: '900', 
          color: '#fff', 
          textTransform: 'uppercase', 
          letterSpacing: '5px',
          margin: 0,
          animation: 'fadeInDown 0.8s ease'
        }}>
          {title}
        </h1>
        <div style={{ 
          width: '80px', 
          height: '4px', 
          backgroundColor: '#00d084', 
          margin: '30px auto' 
        }}></div>
        <p className="responsive-subtitle" style={{ 
          fontSize: '20px', 
          color: '#ccc', 
          maxWidth: '700px', 
          margin: '0 auto',
          lineHeight: '1.6',
          animation: 'fadeInUp 0.8s ease'
        }}>
          {subtitle}
        </p>
      </div>
    </div>
  )
}

export default Banner
