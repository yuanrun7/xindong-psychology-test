const screenshotFallback = '请使用系统长截图保存报告';

export async function copyShareText(text = '我刚完成了「恋爱人格雷达」，来看看你的心动报告吧！', env = {}) {
  const clipboard = env.clipboard ?? globalThis.navigator?.clipboard;
  try {
    if (clipboard?.writeText) {
      await clipboard.writeText(text);
      return { ok: true, message: '分享文案已复制' };
    }

    const documentRef = env.document ?? globalThis.document;
    if (!documentRef?.createElement || !documentRef.execCommand) throw new Error('clipboard unavailable');
    const input = documentRef.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    documentRef.body.append(input);
    input.select();
    const copied = documentRef.execCommand('copy');
    input.remove();
    if (!copied) throw new Error('copy rejected');
    return { ok: true, message: '分享文案已复制' };
  } catch {
    return { ok: false, message: '复制失败，请长按选择文案' };
  }
}

export async function saveReportPoster(node, env = {}) {
  const documentRef = env.document === undefined ? globalThis.document : env.document;
  const URLRef = env.URL ?? globalThis.URL;
  try {
    const Serializer = env.XMLSerializer ?? globalThis.XMLSerializer;
    if (!node?.cloneNode || !documentRef?.createElement || !Serializer) throw new Error('poster unavailable');
    const width = Math.ceil(node.scrollWidth || node.clientWidth || 390);
    const height = Math.ceil(node.scrollHeight || node.clientHeight || 844);
    const clone = preparePosterClone(node, { document: documentRef, getComputedStyle: env.getComputedStyle });
    const markup = new Serializer().serializeToString(clone);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml">${markup}</div></foreignObject></svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const objectUrl = URLRef.createObjectURL(blob);
    const image = await loadImage(objectUrl, documentRef);
    const canvas = documentRef.createElement('canvas');
    const scale = Math.min(2, globalThis.devicePixelRatio || 1);
    canvas.width = width * scale;
    canvas.height = height * scale;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('poster canvas unavailable');
    context.scale(scale, scale);
    context.fillStyle = '#FFF9F3';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    assertPosterCanvas(canvas);
    URLRef.revokeObjectURL(objectUrl);
    const png = await canvasToBlob(canvas);
    const pngUrl = URLRef.createObjectURL(png);
    const link = documentRef.createElement('a');
    link.download = '心动恋爱人格报告.png';
    link.href = pngUrl;
    link.click();
    URLRef.revokeObjectURL(pngUrl);
    return { ok: true, message: '报告海报已保存' };
  } catch {
    return { ok: false, message: screenshotFallback };
  }
}

function loadImage(url, documentRef) {
  return new Promise((resolve, reject) => {
    const image = documentRef.createElement('img');
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('empty poster')), 'image/png');
  });
}

export function preparePosterClone(node, env = {}) {
  const documentRef = env.document ?? globalThis.document;
  const readStyle = env.getComputedStyle ?? globalThis.getComputedStyle;
  if (!node?.cloneNode || !node.querySelectorAll || !documentRef?.createElement || !readStyle) {
    throw new Error('poster styling unavailable');
  }

  const clone = node.cloneNode(true);
  const sources = [node, ...node.querySelectorAll('*')];
  const clones = [clone, ...clone.querySelectorAll('*')];
  if (sources.length !== clones.length) throw new Error('poster clone mismatch');

  sources.forEach((source, index) => {
    const computed = readStyle(source);
    const targetStyle = clones[index]?.style;
    if (!computed?.length || !targetStyle?.setProperty) throw new Error('poster style unavailable');
    for (let propertyIndex = 0; propertyIndex < computed.length; propertyIndex += 1) {
      const property = computed[propertyIndex];
      targetStyle.setProperty(
        property,
        computed.getPropertyValue(property),
        computed.getPropertyPriority(property),
      );
    }
  });

  const sourceCanvases = sources.filter((element) => element.tagName === 'CANVAS');
  const cloneCanvases = clones.filter((element) => element.tagName === 'CANVAS');
  if (sourceCanvases.length !== cloneCanvases.length) throw new Error('poster canvas mismatch');
  sourceCanvases.forEach((canvas, index) => {
    const dataUrl = canvas.toDataURL?.('image/png');
    if (!dataUrl?.startsWith('data:image/png;base64,') || dataUrl.length < 32) throw new Error('poster canvas empty');
    const image = documentRef.createElement('img');
    image.src = dataUrl;
    image.alt = canvas.getAttribute?.('aria-label') || '关系雷达图';
    image.width = canvas.width;
    image.height = canvas.height;
    const canvasStyle = cloneCanvases[index].getAttribute?.('style');
    if (canvasStyle) image.setAttribute('style', canvasStyle);
    cloneCanvases[index].replaceWith(image);
  });

  return clone;
}

export function assertPosterCanvas(canvas) {
  const context = canvas?.getContext?.('2d');
  const width = Math.floor(canvas?.width);
  const height = Math.floor(canvas?.height);
  if (!context?.getImageData || width < 1 || height < 1) throw new Error('poster pixels invalid');

  const columns = 8;
  const rows = 8;
  const colors = new Set();
  let visiblePixels = 0;
  let minimumLuminance = 255;
  let maximumLuminance = 0;

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const x = Math.min(width - 1, Math.floor(((column + .5) / columns) * width));
      const y = Math.min(height - 1, Math.floor(((row + .5) / rows) * height));
      const pixel = context.getImageData(x, y, 1, 1)?.data;
      if (!pixel || pixel.length < 4 || pixel[3] < 32) continue;
      visiblePixels += 1;
      const luminance = pixel[0] * .2126 + pixel[1] * .7152 + pixel[2] * .0722;
      minimumLuminance = Math.min(minimumLuminance, luminance);
      maximumLuminance = Math.max(maximumLuminance, luminance);
      colors.add(`${pixel[0] >> 4}:${pixel[1] >> 4}:${pixel[2] >> 4}`);
    }
  }

  if (visiblePixels < 8 || colors.size < 3 || maximumLuminance - minimumLuminance < 18) {
    throw new Error('poster pixels invalid');
  }
  return true;
}
