"use client";

import { useResponsive, getResponsiveValue } from '../hooks/useResponsive';

export default function Hero() {
  const screenSize = useResponsive();

  const heroStyles = {
    minHeight: '100vh',
    background: 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: getResponsiveValue('20px', '40px', '60px', screenSize)
  };

  const contentStyles = {
    textAlign: 'center',
    color: '#fff',
    zIndex: 10,
    position: 'relative',
    maxWidth: '100%',
    padding: getResponsiveValue('0 15px', '0 25px', '0 40px', screenSize)
  };

  const titleStyles = {
    fontSize: getResponsiveValue('2.5rem', '3.5rem', '4.5rem', screenSize),
    fontWeight: 'bold',
    marginBottom: '1rem',
    background: 'linear-gradient(45deg, #00ffff, #ff00ff, #00ff00)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    lineHeight: 1.2,
    animation: 'titleGlow 3s ease-in-out infinite alternate',
    textShadow: '0 0 30px rgba(0, 255, 255, 0.5)'
  };

  const subtitleStyles = {
    fontSize: getResponsiveValue('1rem', '1.25rem', '1.5rem', screenSize),
    opacity: 0.9,
    marginBottom: '2rem',
    lineHeight: 1.4,
    color: '#00ffff',
    textShadow: '0 0 20px rgba(0, 255, 255, 0.3)',
    animation: 'subtitlePulse 4s ease-in-out infinite'
  };

  const backgroundEffectStyles = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.02) 0%, transparent 50%)',
    pointerEvents: 'none'
  };

  return (
    <div style={heroStyles}>
      <div style={backgroundEffectStyles}></div>
      <div style={contentStyles}>
        <h1 style={titleStyles}>
          Mi Portafolio
        </h1>
        <p style={subtitleStyles}>
          Daniel Quenta Escobar - Desarrollador Full Stack
        </p>
      </div>
      
      <style jsx>{`
        @keyframes titleGlow {
          0% { 
            filter: brightness(1) drop-shadow(0 0 20px rgba(0, 255, 255, 0.3));
          }
          50% { 
            filter: brightness(1.2) drop-shadow(0 0 30px rgba(255, 0, 255, 0.4));
          }
          100% { 
            filter: brightness(1) drop-shadow(0 0 25px rgba(0, 255, 0, 0.3));
          }
        }
        
        @keyframes subtitlePulse {
          0% { 
            opacity: 0.8; 
            transform: translateY(0px);
          }
          50% { 
            opacity: 1; 
            transform: translateY(-2px);
          }
          100% { 
            opacity: 0.8; 
            transform: translateY(0px);
          }
        }
      `}</style>
    </div>
  );
}