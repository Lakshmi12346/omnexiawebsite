import React, { useEffect, useRef } from "react";

const WaveBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const lines = [];
    const lineCount = 50;

    for (let i = 0; i < lineCount; i++) {
      lines.push({
        y: canvas.height * 0.5,
        length: 0.003,
        amplitude: 80 + i * 1.5,
        speed: 0.01 + i * 0.0002,
        offset: i * 0.1,
        color: `rgba(${106 - i}, ${76 + i * 2}, ${255 - i}, 0.3)`,
      });
    }

    let increment = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      increment += 0.015;

      const waveGradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
      waveGradient.addColorStop(0, "#ec4899");
      waveGradient.addColorStop(0.5, "#8b5cf6");
      waveGradient.addColorStop(1, "#06b6d4");

      lines.forEach((line) => {
        ctx.beginPath();

        for (let x = 0; x <= canvas.width; x += 5) {
          const y =
            line.y +
            Math.sin(x * line.length + increment + line.offset) *
              line.amplitude *
              Math.sin(increment * 0.5 + line.offset * 0.5);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = waveGradient;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.3;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
};

export default WaveBackground;
