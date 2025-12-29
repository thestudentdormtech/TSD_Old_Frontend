import { useEffect, useRef } from "react";

type EffectType = "fireworks" | "snow" | "none";

interface Props {
  type?: EffectType;
}

export default function FestivalEffects({ type = "none" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  /* =========================
     CANVAS RESIZE
  ========================= */
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  /* =====================================================
        ROCKET FIREWORKS (UNCHANGED)
     ===================================================== */
  const startFireworks = () => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    resizeCanvas();

    const W = canvas.width;
    const H = canvas.height;

    const rockets: any[] = [];
    const particles: any[] = [];

    const rand = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const colors = ["#ff4a4a", "#ffd93d", "#4acaff", "#8aff4a", "#ffffff"];

    function launchRocket() {
      rockets.push({
        x: rand(W * 0.2, W * 0.8),
        y: H,
        vx: rand(-0.6, 0.6),
        vy: rand(-11, -14),
        targetY: rand(H * 0.2, H * 0.45),
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    function explode(x: number, y: number, color: string) {
      const count = 90;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = rand(2, 6);
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: rand(0.012, 0.02),
          size: rand(2.5, 4.5),
          color,
        });
      }
    }

    function animate() {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      rockets.forEach((r, i) => {
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.15;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      });

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          return;
        }

        ctx.globalAlpha = p.life * 0.85;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    launchRocket();
    const interval = setInterval(launchRocket, 1200);
    animate();

    return () => clearInterval(interval);
  };

  /* =====================================================
        FAST SNOW + ACCUMULATION
     ===================================================== */
  const startSnow = () => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    resizeCanvas();

    const W = canvas.width;
    const H = canvas.height;

    const FLAKE_COUNT = 260;
    const flakes: any[] = [];
    const snowPile: number[] = new Array(W).fill(0);

    for (let i = 0; i < FLAKE_COUNT; i++) {
      flakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 4 + 3,
        speed: Math.random() * 2.5 + 2.2, // MUCH FASTER
        drift: Math.random() * 0.8 - 0.4,
        angle: Math.random() * Math.PI,
        spin: Math.random() * 0.02,
      });
    }

    function drawSnowflake(x: number, y: number, r: number, angle: number) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      ctx.strokeStyle = "rgba(220,240,255,0.95)";
      ctx.lineWidth = 1.4;
      ctx.shadowColor = "rgba(180,220,255,0.9)";
      ctx.shadowBlur = 4;

      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, r);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawSnowPile() {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(0, H);

      for (let x = 0; x < W; x++) {
        ctx.lineTo(x, H - snowPile[x]);
      }

      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    }

    function animateSnow() {
      ctx.clearRect(0, 0, W, H);

      flakes.forEach((f) => {
        drawSnowflake(f.x, f.y, f.r, f.angle);

        f.y += f.speed;
        f.x += f.drift;
        f.angle += f.spin;

        const ground = H - (snowPile[Math.floor(f.x)] || 0);

        if (f.y >= ground) {
          const ix = Math.floor(f.x);
          snowPile[ix] = Math.min((snowPile[ix] || 0) + 0.4, 120);
          f.y = -10;
          f.x = Math.random() * W;
        }
      });

      drawSnowPile();
      requestAnimationFrame(animateSnow);
    }

    animateSnow();
  };

  /* =========================
     EFFECT CONTROLLER
  ========================= */
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    if (type === "fireworks") startFireworks();
    if (type === "snow") startSnow();

    return () => window.removeEventListener("resize", resizeCanvas);
  }, [type]);

  if (type === "none") return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}
