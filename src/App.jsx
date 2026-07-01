import React, { useRef } from 'react';
import Form from './components/Form';
import './App.css';

/**
 * App Component
 * Hosts the Student Admission Form inside an interactive 3D cinematic space.
 * Uses a mouse move listener to calculate and set custom CSS variables
 * dynamically, triggering responsive 3D tilt parallax and cursor glow effects.
 */
function App() {
  // Reference to the main container element
  const containerRef = useRef(null);

  // Dynamic mouse move handler to feed positions into CSS
  const handleMouseMove = (e) => {
    const container = containerRef.current;
    if (!container) return;

    // Get the bounding box of the window
    const rect = container.getBoundingClientRect();
    
    // Calculate coordinates relative to center of the screen
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Calculate rotation angles (caps tilt at a subtle 10 degrees)
    const rotateX = -(y / (rect.height / 2)) * 10;
    const rotateY = (x / (rect.width / 2)) * 10;

    // Set styles directly via CSS variables for smooth performance (60fps)
    container.style.setProperty('--rx', `${rotateX}deg`);
    container.style.setProperty('--ry', `${rotateY}deg`);
    
    // Set variables for the cursor tracking light orb
    container.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    container.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  // Reset the rotation variables when the mouse leaves the screen
  const handleMouseLeave = () => {
    const container = containerRef.current;
    if (!container) return;

    container.style.setProperty('--rx', '0deg');
    container.style.setProperty('--ry', '0deg');
  };

  return (
    <div 
      className="app-container" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Cinematic HUD elements */}
      <div className="hud-grid-background"></div>
      <div className="hud-overlay"></div>
      <div className="hud-scanline"></div>
      <div className="cursor-glow-orb"></div>
      
      <main className="form-wrapper">
        <Form />
      </main>
    </div>
  );
}

export default App;
