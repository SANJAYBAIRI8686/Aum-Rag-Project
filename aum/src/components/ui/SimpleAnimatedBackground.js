import React from 'react';

export function SimpleAnimatedBackground() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: -10,
      background: 'linear-gradient(45deg, #111827, #1f2937, #111827)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 8s ease infinite',
      pointerEvents: 'none'
    }}>
      {/* Animated dots using CSS */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden'
      }}>
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              backgroundColor: '#ff6b35',
              borderRadius: '50%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: 0.6
            }}
          />
        ))}
      </div>
      
      {/* CSS Animation Styles */}
      <style jsx>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px);
            opacity: 0.6;
          }
          25% { 
            transform: translateY(-20px) translateX(10px);
            opacity: 0.8;
          }
          50% { 
            transform: translateY(-10px) translateX(-5px);
            opacity: 1;
          }
          75% { 
            transform: translateY(-30px) translateX(15px);
            opacity: 0.7;
          }
        }
      `}</style>
    </div>
  );
}

