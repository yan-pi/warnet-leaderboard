import confetti from "canvas-confetti";

export function fireDownConfetti(count: number) {
  const intensity = Math.min(count, 10);
  const particleCount = 60 + intensity * 30;

  confetti({
    particleCount,
    spread: 80,
    origin: { y: 0.6 },
    colors: ["#ef4444", "#f97316", "#eab308", "#dc2626", "#b91c1c"],
    gravity: 1.2,
    scalar: 1.1,
  });

  if (count >= 3) {
    setTimeout(() => {
      confetti({
        particleCount: Math.floor(particleCount * 0.6),
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: ["#ef4444", "#f97316", "#eab308"],
      });
      confetti({
        particleCount: Math.floor(particleCount * 0.6),
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: ["#ef4444", "#f97316", "#eab308"],
      });
    }, 200);
  }
}
