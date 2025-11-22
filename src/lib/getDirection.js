export function getDirection(e, element) {
  const bounds = element.getBoundingClientRect();
  const x = e.clientX - bounds.left - bounds.width / 2;
  const y = e.clientY - bounds.top - bounds.height / 2;

  const angle = Math.atan2(y, x) * (180 / Math.PI);

  if (angle >= -45 && angle <= 45) return "right";
  if (angle > 45 && angle < 135) return "bottom";
  if (angle >= 135 || angle <= -135) return "left";
  return "top";
}
