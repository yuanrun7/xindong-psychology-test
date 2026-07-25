const TAU = Math.PI * 2;

export function drawRadar(canvas, datasets, labels, options = {}) {
  const context = canvas?.getContext?.('2d');
  if (!context) return { points: [] };

  const cssWidth = canvas.clientWidth || 320;
  const cssHeight = canvas.clientHeight || cssWidth;
  const dpr = Math.max(1, options.devicePixelRatio ?? globalThis.devicePixelRatio ?? 1);
  canvas.width = Math.round(cssWidth * dpr);
  canvas.height = Math.round(cssHeight * dpr);
  canvas.style.width = `${cssWidth}px`;
  canvas.style.height = `${cssHeight}px`;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, cssWidth, cssHeight);
  if (!labels?.length) return { points: [] };

  const center = { x: cssWidth / 2, y: cssHeight / 2 };
  const radius = Math.max(42, Math.min(cssWidth, cssHeight) / 2 - 50);
  const angleFor = (index) => -Math.PI / 2 + (TAU * index) / labels.length;
  const coordinate = (index, scale) => ({
    x: center.x + Math.cos(angleFor(index)) * radius * scale,
    y: center.y + Math.sin(angleFor(index)) * radius * scale,
  });

  context.lineWidth = 1;
  for (let ring = 1; ring <= 5; ring += 1) {
    polygon(context, labels.map((_, index) => coordinate(index, ring / 5)));
    context.strokeStyle = ring === 5 ? 'rgba(113, 134, 173, .26)' : 'rgba(113, 134, 173, .12)';
    context.stroke();
  }

  labels.forEach((label, index) => {
    const edge = coordinate(index, 1);
    const textPoint = coordinate(index, 1.19);
    context.beginPath();
    context.moveTo(center.x, center.y);
    context.lineTo(edge.x, edge.y);
    context.strokeStyle = 'rgba(113, 134, 173, .12)';
    context.stroke();
    context.fillStyle = '#696778';
    context.font = '12px "PingFang SC", "Microsoft YaHei", sans-serif';
    context.textAlign = Math.abs(textPoint.x - center.x) < 8 ? 'center' : textPoint.x < center.x ? 'right' : 'left';
    context.textBaseline = Math.abs(textPoint.y - center.y) < 8 ? 'middle' : textPoint.y < center.y ? 'bottom' : 'top';
    context.fillText(label, textPoint.x, textPoint.y);
  });

  const points = [];
  (datasets ?? []).forEach((dataset, datasetIndex) => {
    const color = dataset.color || (datasetIndex ? '#7186AD' : '#D85E89');
    const datasetPoints = labels.map((label, index) => {
      const value = clampScore(dataset.values?.[index]);
      const point = coordinate(index, value / 100);
      points.push({ ...point, label, value, dataset: dataset.label || `数据 ${datasetIndex + 1}` });
      return point;
    });
    polygon(context, datasetPoints);
    context.fillStyle = toAlpha(color, .14);
    context.strokeStyle = color;
    context.lineWidth = 2;
    context.fill();
    context.stroke();
    datasetPoints.forEach((point) => {
      context.beginPath();
      context.arc(point.x, point.y, 3.5, 0, TAU);
      context.fillStyle = color;
      context.fill();
    });
  });

  return { points, width: cssWidth, height: cssHeight };
}

function polygon(context, points) {
  context.beginPath();
  points.forEach((point, index) => index
    ? context.lineTo(point.x, point.y)
    : context.moveTo(point.x, point.y));
  context.closePath();
}

function clampScore(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(100, Math.max(0, number)) : 0;
}

function toAlpha(color, alpha) {
  if (/^#[\da-f]{6}$/i.test(color)) {
    const channels = color.slice(1).match(/../g).map((channel) => Number.parseInt(channel, 16));
    return `rgba(${channels.join(', ')}, ${alpha})`;
  }
  return color;
}
