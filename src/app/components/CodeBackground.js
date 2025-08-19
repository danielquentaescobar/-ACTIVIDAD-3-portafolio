"use client";

import { useEffect, useState } from 'react';

export default function CodeBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const codeSnippets = [
    'function createApp() {',
    'const data = await fetch(url);',
    'return response.json();',
    'if (condition) {',
    'export default Component;',
    'import React from "react";',
    'const [state, setState] = useState();',
    'useEffect(() => {});',
    'console.log("Hello World");',
    'async/await operations',
    'try { ... } catch (error) {}',
    'Array.map((item) => {})',
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 1,
      overflow: 'hidden'
    }}>
      {/* Código flotante */}
      {codeSnippets.map((code, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            color: 'rgba(0, 255, 255, 0.1)',
            fontSize: '12px',
            fontFamily: 'monospace',
            whiteSpace: 'nowrap',
            animation: `floatCode ${10 + Math.random() * 10}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
            transform: `rotate(${Math.random() * 15 - 7.5}deg)`
          }}
        >
          {code}
        </div>
      ))}

      {/* Partículas de datos */}
      {[...Array(30)].map((_, i) => (
        <div
          key={`particle-${i}`}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            background: `rgba(${Math.random() > 0.5 ? '0, 255, 255' : '255, 0, 255'}, 0.6)`,
            borderRadius: '50%',
            animation: `particleFloat ${5 + Math.random() * 10}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 3}s`,
            boxShadow: '0 0 10px currentColor'
          }}
        />
      ))}

      <style jsx>{`
        @keyframes floatCode {
          0% {
            transform: translateX(-100px) translateY(0px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateX(calc(100vw + 100px)) translateY(-50px) rotate(5deg);
            opacity: 0;
          }
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
