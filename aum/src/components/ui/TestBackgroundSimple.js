import React from 'react';

export function TestBackgroundSimple() {
  console.log('TestBackgroundSimple: Rendering component');
  
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: -10,
        background: 'linear-gradient(45deg, #ff6b35, #f7931e, #ff6b35)',
        opacity: 0.3,
        pointerEvents: 'none'
      }}
    >
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        color: 'white',
        fontSize: '16px',
        fontWeight: 'bold',
        background: 'rgba(0,0,0,0.5)',
        padding: '10px',
        borderRadius: '5px'
      }}>
        BACKGROUND IS WORKING!
      </div>
    </div>
  );
}

