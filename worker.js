let smooth = { x: 0, y: 0 };

onmessage = (e) => {
  const { x, y } = e.data;

  // exponential smoothing (Beat Saber style)
  smooth.x += (x - smooth.x) * 0.35;
  smooth.y += (y - smooth.y) * 0.35;

  postMessage(smooth);
};