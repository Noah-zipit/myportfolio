// src/components/UnicornLaserEffect.jsx
import React, { useEffect, useRef } from 'react';

const UnicornLaserEffect = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Initialize Unicorn Studio if it hasn't been initialized
    if (!window.UnicornStudio || !window.UnicornStudio.isInitialized) {
      const script = document.createElement('script');
      script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js";
      script.async = true;
      script.onload = function() {
        if (!window.UnicornStudio.isInitialized) {
          window.UnicornStudio.init();
          window.UnicornStudio.isInitialized = true;
        }
      };
      document.head.appendChild(script);

      // Clean up script when component unmounts
      return () => {
        document.head.removeChild(script);
      };
    } else if (window.UnicornStudio && window.UnicornStudio.isInitialized) {
      // If already initialized, just reinitialize for this component
      window.UnicornStudio.init();
    }
  }, []);

  return (
    <div 
      className="unicorn-container w-full h-full"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        overflow: 'hidden'
      }}
    >
      <div 
        data-us-project="jDD7juBRWWWki85FqNcX" 
        style={{ 
          width: '100%', 
          height: '100%',
          maxWidth: '100vw',
          maxHeight: '100vh'
        }}
        ref={containerRef}
      />
    </div>
  );
};

export default UnicornLaserEffect;