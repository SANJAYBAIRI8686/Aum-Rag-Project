import React from 'react';

export function CSSAnimatedBackground() {
  return (
    <>
      {/* CSS Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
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
          
          .animated-bg {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: -10;
            background: linear-gradient(45deg, #111827, #1f2937, #111827);
            background-size: 400% 400%;
            animation: gradientShift 8s ease infinite;
            pointer-events: none;
          }
          
          .animated-dot {
            position: absolute;
            width: 4px;
            height: 4px;
            background-color: #ff6b35;
            border-radius: 50%;
            animation: float 3s ease-in-out infinite;
            opacity: 0.6;
          }
        `
      }} />
      
      {/* Background Container */}
      <div className="animated-bg">
        {/* Animated dots */}
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="animated-dot"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
    </>
  );
}

