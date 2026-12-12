type Point = [number, number, number];

export function drawGlassOrbit(ctx: CanvasRenderingContext2D, width: number, height: number, yaw: number, pitch: number, seed: number) {
  const x = width / 2;
  const y = height / 2;
  const size = Math.min(width, height) * .355;
  const shadow = ctx.createRadialGradient(x, y + size * 1.17, 0, x, y + size * 1.17, size);
  shadow.addColorStop(0, "#759ab03a");
  shadow.addColorStop(1, "#759ab000");
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(x, y + size * 1.17, size, size * .095, 0, 0, Math.PI * 2);
  ctx.fill();

  const rings = Array.from({ length: 5 }, (_, ring) => {
    const tilt = ring * Math.PI / 5 + .18;
    const phase = seed * .31 + ring * 1.18;
    return Array.from({ length: 129 }, (_, index): Point => {
      const t = index / 128 * Math.PI * 2;
      const r = 1 + .13 * Math.cos(3 * t + phase) + .08 * Math.sin(2 * t - phase);
      const a = r * Math.cos(t);
      const b = r * Math.sin(t);
      const deviation = .24 * Math.sin(2 * t + phase);
      const px = a * Math.cos(tilt) - deviation * Math.sin(tilt);
      const pz = a * Math.sin(tilt) + deviation * Math.cos(tilt);
      const rx = px * Math.cos(yaw) + pz * Math.sin(yaw);
      const rz = pz * Math.cos(yaw) - px * Math.sin(yaw);
      const ry = b * Math.cos(pitch) - rz * Math.sin(pitch);
      const depth = b * Math.sin(pitch) + rz * Math.cos(pitch);
      const perspective = 3.8 / (3.8 - depth);
      return [x + rx * size * perspective, y + ry * size * perspective, depth];
    });
  });

  function paintRings(front: boolean) {
    rings.forEach((points, ring) => {
      const sheen = ctx.createLinearGradient(x - size, y - size, x + size, y + size);
      sheen.addColorStop(0, "#526b9d");
      sheen.addColorStop(.24, ring % 2 ? "#abbde4" : "#b3e3ed");
      sheen.addColorStop(.43, "#f7ffff");
      sheen.addColorStop(.59, "#568ba7");
      sheen.addColorStop(.75, ring % 2 ? "#91d4dc" : "#a59be4");
      sheen.addColorStop(1, "#5e65a5");
      ctx.beginPath();
      for (let i = 1; i < points.length; i++) {
        const [ax, ay, az] = points[i - 1];
        const [bx, by, bz] = points[i];
        if ((az + bz >= 0) !== front) continue;
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
      }
      ctx.lineCap = "round";
      ctx.globalAlpha = front ? .92 : .66;
      ctx.strokeStyle = "#5b7598";
      ctx.lineWidth = size * .053;
      ctx.stroke();
      ctx.strokeStyle = sheen;
      ctx.lineWidth = size * .044;
      ctx.stroke();
      ctx.globalAlpha = .7;
      ctx.strokeStyle = "#e9fcff";
      ctx.lineWidth = size * .011;
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  paintRings(false);
  const radius = size * .29;
  const sphere = ctx.createRadialGradient(x - radius * .4, y - radius * .48, radius * .04, x, y, radius);
  sphere.addColorStop(0, "#fff");
  sphere.addColorStop(.25, "#c8eef9");
  sphere.addColorStop(.52, "#7ca2c0");
  sphere.addColorStop(.72, "#516b9b");
  sphere.addColorStop(.88, "#9cdde6");
  sphere.addColorStop(1, "#8178bf");
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = sphere;
  ctx.fill();
  paintRings(true);
}
