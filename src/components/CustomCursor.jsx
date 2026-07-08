import { useEffect, useRef } from 'react';

export const CustomCursor = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let particles = [];
    // Initialize target mouse and actual rendered mouse positions for smooth interpolation
    let mouse = { x: width / 2, y: height / 2 };
    let renderMouse = { x: width / 2, y: height / 2 };
    
    let isHovering = false;
    let cursorText = "";
    
    // Smooth transition values for cursor size
    let currentRadius = 5;
    let targetRadius = 5;

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 2;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = `hsla(${260 + Math.random() * 40}, 100%, 70%, ${Math.random() * 0.5 + 0.1})`;
        this.life = 1.0;
        this.decay = Math.random() * 0.02 + 0.01;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        this.size *= 0.95; // Shrink
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const updateMousePosition = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      // Add particles on move
      for(let i = 0; i < 3; i++) {
        particles.push(new Particle(mouse.x, mouse.y));
      }

      // Check current element under cursor for immediate response
      checkHoverState(e.target);
    };

    const checkHoverState = (target) => {
      const customEl = target.closest('[data-cursor]');
      if (customEl) {
        isHovering = true;
        cursorText = customEl.getAttribute('data-cursor');
        targetRadius = 40; // Large circle for text
      } else {
        isHovering = false;
        cursorText = "";
        targetRadius = 5; // Small dot
      }
    };

    const handleMouseOver = (e) => {
      checkHoverState(e.target);
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('resize', () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    });

    // Hide default cursor
    document.body.style.cursor = 'none';

    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Smooth interpolation for mouse position
      renderMouse.x += (mouse.x - renderMouse.x) * 0.2;
      renderMouse.y += (mouse.y - renderMouse.y) * 0.2;

      // Smooth interpolation for radius
      currentRadius += (targetRadius - currentRadius) * 0.2;

      ctx.globalAlpha = 1;

      if (cursorText) {
        // Draw solid circle for text
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(renderMouse.x, renderMouse.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw Text inside
        ctx.fillStyle = '#0E1228'; // Dark color
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cursorText, renderMouse.x, renderMouse.y);
      } else {
        // Draw standard hover or dot
        ctx.fillStyle = isHovering ? '#fff' : '#a78bfa';
        ctx.beginPath();
        ctx.arc(renderMouse.x, renderMouse.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();

        // Draw ring if hovering (but not text cursor)
        if (isHovering && !cursorText) {
          ctx.strokeStyle = '#a78bfa';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(renderMouse.x, renderMouse.y, currentRadius + 10, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Draw particle trail
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].life <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationId);
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] mix-blend-screen hidden md:block"
    />
  );
};
