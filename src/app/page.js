"use client";

import { useState } from 'react';
import Hero from './components/hero';
import Nav from './components/nav';
import QuienSoy from './components/QuienSoy';
import Habilidades from './components/habilidades';
import Portafolio from './components/portafolio';
import Contacto from './components/contacto';
import CodeBackground from './components/CodeBackground';

export default function Home() {
  const [activeSection, setActiveSection] = useState('');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'Contacto':
        return <Contacto onBack={() => setActiveSection('')} />;
      case 'Habilidades':
        return <Habilidades onBack={() => setActiveSection('')} />;
      case 'Portafolio':
        return <Portafolio onBack={() => setActiveSection('')} />;
      case '¿Quién Soy?':
        return <QuienSoy onBack={() => setActiveSection('')} />;
      default:
        return <Hero />;
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #533483 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Efectos de programación animados */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `
          linear-gradient(90deg, transparent 0%, rgba(0, 255, 255, 0.03) 50%, transparent 100%),
          radial-gradient(circle at 20% 30%, rgba(0, 255, 255, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(255, 0, 255, 0.08) 0%, transparent 50%),
          radial-gradient(circle at 60% 20%, rgba(0, 255, 0, 0.05) 0%, transparent 40%)
        `,
        animation: 'codeFlow 15s ease-in-out infinite alternate',
        pointerEvents: 'none'
      }} />
      
      {/* Grid de código binario */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0, 255, 255, 0.15) 1px, transparent 0)',
        backgroundSize: '40px 40px',
        opacity: 0.3,
        animation: 'matrixFlow 20s linear infinite',
        pointerEvents: 'none'
      }} />
      
      {/* Partículas flotantes de código */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none'
      }}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${10 + (i * 6)}%`,
              top: `${20 + (i % 3) * 25}%`,
              width: '2px',
              height: '20px',
              background: `linear-gradient(180deg, rgba(0, 255, 255, ${0.6 - i * 0.03}) 0%, transparent 100%)`,
              animation: `codeParticle ${8 + (i % 4)}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`,
              transform: `rotate(${i * 12}deg)`,
              boxShadow: '0 0 10px rgba(0, 255, 255, 0.5)'
            }}
          />
        ))}
      </div>
      
      {/* Líneas de conexión dinámicas */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: `
          linear-gradient(45deg, transparent 40%, rgba(0, 255, 255, 0.1) 50%, transparent 60%),
          linear-gradient(-45deg, transparent 40%, rgba(255, 0, 255, 0.08) 50%, transparent 60%)
        `,
        animation: 'networkPulse 12s ease-in-out infinite',
        pointerEvents: 'none'
      }} />
      
      <CodeBackground />
      <Nav activeSection={activeSection} onSectionChange={setActiveSection} />
      {renderActiveSection()}
      
      <style jsx>{`
        @keyframes codeFlow {
          0% { 
            transform: translateX(-10px) translateY(-5px); 
            opacity: 0.8;
          }
          50% { 
            transform: translateX(10px) translateY(5px); 
            opacity: 1;
          }
          100% { 
            transform: translateX(-5px) translateY(-10px); 
            opacity: 0.9;
          }
        }
        
        @keyframes matrixFlow {
          0% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.3;
          }
          50% { 
            transform: translateY(-20px) rotate(2deg); 
            opacity: 0.5;
          }
          100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.3;
          }
        }
        
        @keyframes codeParticle {
          0% { 
            transform: translateY(0px) scale(1) rotate(0deg); 
            opacity: 0;
          }
          20% { 
            opacity: 1;
          }
          80% { 
            opacity: 1;
          }
          100% { 
            transform: translateY(-30px) scale(1.2) rotate(360deg); 
            opacity: 0;
          }
        }
        
        @keyframes networkPulse {
          0% { 
            opacity: 0.3; 
            transform: scale(1);
          }
          50% { 
            opacity: 0.7; 
            transform: scale(1.05);
          }
          100% { 
            opacity: 0.3; 
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
