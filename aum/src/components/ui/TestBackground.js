import React from 'react';

export function TestBackground() {
  console.log('TestBackground: Component rendering');
  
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
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        color: 'white',
        fontSize: '24px',
        fontWeight: 'bold',
        textAlign: 'center'
      }}>
        TEST BACKGROUND IS WORKING!
      </div>
    </div>
  );
}

