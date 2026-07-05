export function buildChartPath(
  points: number[],
  width: number,
  height: number
): string {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const coords = points.map((point, i) => {
    const x = (i / (points.length - 1)) * width;
    const y = height - ((point - min) / range) * (height - 20) - 10;
    return [x, y] as const;
  });

  const line = coords
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");

  return `${line} L ${width} ${height} L 0 ${height} Z`;
}

export function buildLinePath(
  points: number[],
  width: number,
  height: number
): string {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  return points
    .map((point, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((point - min) / range) * (height - 20) - 10;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
}

export function getLastPointY(
  points: number[],
  width: number,
  height: number
): number {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const lastPoint = points[points.length - 1];

  return height - ((lastPoint - min) / range) * (height - 20) - 10;
}
