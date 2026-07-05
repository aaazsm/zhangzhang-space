import { useEffect, useRef } from 'react';

const PixelSnow = ({
  color = '#ffffff',
  flakeSize = 0.01,
  minFlakeSize = 1.25,
  pixelResolution = 200,
  speed = 1.25,
  density = 0.3,
  direction = 125,
  brightness = 1,
  depthFade = 8,
  farPlane = 20,
  gamma = 0.4545,
  variant = 'square',
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles();
    };

    const initParticles = () => {
      const area = canvas.width * canvas.height;
      const numParticles = Math.floor(area * density / 1000);
      particles = [];
      for (let i = 0; i < numParticles; i++) {
        particles.push(createParticle());
      }
    };

    const createParticle = () => {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * farPlane,
        size: Math.random() * flakeSize * pixelResolution + minFlakeSize,
        speed: Math.random() * speed + 0.5,
      };
    };

    const update = () => {
      const rad = (direction * Math.PI) / 180;
      const dx = Math.sin(rad);
      const dy = Math.cos(rad);

      particles.forEach((p) => {
        const depthFactor = 1 - p.z / farPlane;
        const currentSpeed = p.speed * depthFactor * speed;
        p.x += dx * currentSpeed;
        p.y += dy * currentSpeed;

        if (p.y > canvas.height + p.size) {
          p.y = -p.size;
          p.x = Math.random() * canvas.width;
          p.z = Math.random() * farPlane;
        }
        if (p.x > canvas.width + p.size) p.x = -p.size;
        if (p.x < -p.size) p.x = canvas.width + p.size;
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        const depthFactor = 1 - p.z / farPlane;
        const alpha = Math.pow(depthFactor, depthFade) * brightness;
        
        ctx.fillStyle = color;
        ctx.globalAlpha = alpha;
        
        const size = p.size * depthFactor;
        
        if (variant === 'square') {
          ctx.fillRect(p.x, p.y, size, size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x + size/2, p.y + size/2, size/2, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      
      ctx.globalAlpha = 1;
    };

    const animate = () => {
      update();
      draw();
      animationId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [color, flakeSize, minFlakeSize, pixelResolution, speed, density, direction, brightness, depthFade, farPlane, gamma, variant]);

  return (
    <div className="pixel-snow-container">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default PixelSnow;
