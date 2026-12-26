export const TALLWATCH_MARK_CONSTRUCTION = {
  gridSize: 24,
  gridStep: 3,
  centerX: 12,
  diagonalOffsets: [20, 23],
  cutAngle: 45,
  cap: { left: 2, right: 22, top: 3 },
} as const;
export const TALLWATCH_MARK_VIEW_BOX = `0 0 ${TALLWATCH_MARK_CONSTRUCTION.gridSize} ${TALLWATCH_MARK_CONSTRUCTION.gridSize}`;
const { cap } = TALLWATCH_MARK_CONSTRUCTION;
export const TALLWATCH_MARK_PATH =
  `M${cap.left} ${cap.top} H${cap.right} V8 H12 L9 11 H${cap.left} Z M12 11 H17 V18 L12 23 H9 V14 Z`;

// sRGB equivalents of the light and dark foreground tokens for standalone assets.
export const TALLWATCH_INK = "#09090b";
export const TALLWATCH_PAPER = "#eeeef0";

export function tallwatchMarkSvg(fill: string = TALLWATCH_INK): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${TALLWATCH_MARK_VIEW_BOX}" role="img" aria-label="Tallwatch"><path d="${TALLWATCH_MARK_PATH}" fill="${fill}"/></svg>`;
}

export function tallwatchLockupSvg(fill: string = TALLWATCH_INK): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 168 32" role="img" aria-label="Tallwatch"><path d="${TALLWATCH_MARK_PATH}" transform="translate(0 3)" fill="${fill}"/><text x="30" y="22" fill="${fill}" font-family="Geist, system-ui, sans-serif" font-size="16" font-weight="600" letter-spacing="-0.32">Tallwatch</text></svg>`;
}
