export const pavilion = { x: -2.36, z: 9.85, scale: 0.7 };
export const extension = 2.4,
  center = 4.54,
  edge = 7.02;
export const rails = [
  [-2.42, 2.32],
  [-0.14, 2.78],
  [3.16, 0.82],
];
export const locals = [
  [-2.79, 3.65, 0xb34838, 0.86],
  [2.76, 3.44, 0x295680, 0.94],
  [-2.59, 5.62, 0x80913e, 0.68],
  [1.78, 4.9, 0xbc5938, 0.84],
  [-1.03, 6.25, 0x368483, 0.79],
  [2.76, 5.98, 0xcb8135, 0.68],
];
export function deck(B, night) {
  const trim = night ? 0xa84d47 : 0xc58862,
    stone = night ? 0x442443 : 0x95726a;
  const palette = night
    ? [0x935e7b, 0x8c5171, 0x996887, 0x965973]
    : [0xf1d5ae, 0xdeb99b, 0xe6ccab, 0xeac49e];
  // Keep a continuous base under the café seats and both bridge landings.
  const rows = [10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 10, 9];
  const drift = [
    -0.06, 0.04, 0.08, 0.06, 0.04, -0.04, -0.08, -0.06, 0.04, 0.06, 0.08, 0.03, -0.04, -0.05, -0.08,
    0,
  ];
  for (let j = 0; j < 16; j++) {
    const n = rows[j],
      z = 2.37 + 0.3 * j,
      shift = drift[j];
    B(shift, 0.24, z, (2 * n + 1) * 0.42, 0.84, 0.301, stone);
    for (let i = -n; i <= n; i++) {
      const edgeStone = Math.abs(i) === n;
      const x = shift + i * 0.42,
        border = edgeStone || j === 15 || (j >= 13 && Math.abs(i) >= 24 - j);
      B(
        x,
        0.73,
        z,
        0.416,
        0.16,
        0.296,
        border ? trim : palette[Math.floor((Math.sin(i * 53 + j * 78) + 1) * 378) % 4],
      );
      if (j === 15 || (j >= 13 && edgeStone)) {
        B(x, 0.48, z + 0.131, 0.411, 0.294, 0.081, night ? 0x6a3552 : 0xae8875);
        B(x, 0.177, z + 0.134, 0.411, 0.266, 0.081, stone);
      }
    }
  }
  for (let j = 0; j < 4; j++)
    B(
      2.08,
      0.73 - j * 0.09,
      edge + 0.04 + j * 0.128,
      1.18,
      0.115,
      0.126,
      night ? 0xbd6254 : 0xf7dba4,
    );
  for (let side of [-1, 1]) {
    const x = side * 4.24,
      wood = night ? 0xac3441 : 0x925332;
    for (let z of [4.04, 5.69]) B(x, 0.997, z, 0.62, 0.374, 0.74, wood);
    if (night) {
      for (let z of [4.61, 5.15]) B(x, 0.98, z, 0.4, 0.34, 0.076, stone);
      for (let j = -1; j <= 1; j++) B(x + j * 0.147, 1.18, 4.88, 0.136, 0.074, 0.96, wood);
      for (let j = 0; j < 3; j++)
        B(x + side * 0.23, 1.28 + j * 0.105, 4.88, 0.064, 0.088, 0.96, wood);
    }
    for (let z of [3.59, 4.48, 5.29, 6.16]) B(side * 4.64, 1.04, z, 0.09, 0.46, 0.09, stone);
    for (let y of [1, 1.21]) B(side * 4.64, y, 4.87, 0.064, 0.063, 2.63, wood);
    for (let i = 0; i < 3; i++)
      B(side * (4.28 - i * 0.31), 0.985, 6.22 + i * 0.26, 0.42, 0.35, 0.42, wood);
  }
}
