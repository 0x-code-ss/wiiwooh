/** Screen space, y points down. 0 = right, positive = clockwise, range -PI..PI. */
export const swingAngle = (dx: number, dy: number): number => Math.atan2(dy, dx);

export const angleToVector = (a: number) => ({ x: Math.cos(a), y: Math.sin(a) });

export const normalizeAngle = (a: number): number => {
  const twoPi = Math.PI * 2;
  let r = ((a % twoPi) + twoPi) % twoPi; // 0..2PI
  if (r > Math.PI) r -= twoPi;
  return r;
};
