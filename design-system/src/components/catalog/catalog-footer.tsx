import { TALLWATCH_MARK_CONSTRUCTION } from "@tallwatch/ui/brand/mark";
import { TallwatchMark } from "@tallwatch/ui/icons/app-icon";

const { gridSize, gridStep, centerX, diagonalOffsets, cutAngle, cap } =
  TALLWATCH_MARK_CONSTRUCTION;
const gap = (diagonalOffsets[1] - diagonalOffsets[0]) / Math.SQRT2;

export function CatalogFooter() {
  return (
    <footer
      id="crosscheck-construction"
      className="relative isolate overflow-hidden border-t border-border/50 bg-background print:hidden"
    >
      <DraftingGrid />
      <figure
        aria-label="Crosscheck construction"
        className="mx-auto grid max-w-7xl items-center justify-items-center gap-6 px-5 py-10 sm:px-8 lg:min-h-120 lg:grid-cols-3 lg:gap-0 lg:py-12"
      >
        <ConstructionDrawing />

        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground tabular-nums lg:col-start-1 lg:row-start-1 lg:mb-20 lg:flex-col lg:self-end lg:justify-self-end lg:text-sm 2xl:translate-x-3">
          <li className="flex items-center gap-2.5">
            <ConstructionSymbol />
            <span>{cutAngle} degree cuts</span>
          </li>
          <li className="flex items-center gap-2.5">
            <ConstructionSymbol double />
            <span>{gap.toFixed(2)} unit gap</span>
          </li>
        </ul>

        <figcaption className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground tabular-nums lg:col-start-3 lg:row-start-1 lg:mt-16 lg:flex-col lg:self-start lg:justify-self-end lg:text-sm 2xl:translate-x-8">
          <span>Crosscheck</span>
          <span>Grid {gridSize} by {gridSize}</span>
          <span>Minimum size 16 px</span>
        </figcaption>
      </figure>
    </footer>
  );
}

function ConstructionSymbol({ double = false }: { double?: boolean }) {
  return (
    <span
      aria-hidden
      className="inline-flex size-6 items-center justify-center rounded-md border border-border/60 bg-background/70"
    >
      <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-4">
        <path
          d={double ? "M2 10 L10 2 M6 14 L14 6" : "M3 13 L13 3"}
          stroke="currentColor"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function DraftingGrid() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 size-full text-muted-foreground/20"
    >
      <defs>
        <pattern id="footer-drafting-grid" x="50%" width="64" height="64" patternUnits="userSpaceOnUse">
          <path
            d="M64 0 H0 V64"
            fill="none"
            stroke="currentColor"
            strokeWidth=".5"
            strokeDasharray="4 4"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#footer-drafting-grid)" />
    </svg>
  );
}

function ConstructionDrawing() {
  return (
    <svg
      aria-hidden
      viewBox="-8 -5 40 36"
      fill="none"
      className="w-full max-w-80 overflow-visible lg:col-start-2 lg:row-start-1 lg:max-w-none 2xl:w-106"
    >
      <defs>
        <pattern id="footer-crosscheck-grid" width={gridStep} height={gridStep} patternUnits="userSpaceOnUse">
          <path
            d={`M${gridStep} 0 H0 V${gridStep}`}
            fill="none"
            stroke="currentColor"
            strokeWidth=".05"
            strokeDasharray=".27 .3"
            className="text-muted-foreground/20"
          />
        </pattern>
      </defs>
      <path
        d={`M-110 0 H134 M-110 ${gridSize} H134 M0 -50 V70 M${gridSize} -50 V70`}
        stroke="currentColor"
        strokeWidth=".05"
        className="text-muted-foreground/24"
      />
      <rect width={gridSize} height={gridSize} fill="url(#footer-crosscheck-grid)" />
      <g className="text-foreground/9">
        <TallwatchMark aria-hidden width={gridSize} height={gridSize} />
      </g>
      <path
        d={`M${centerX} -1 V${gridSize + 1} ${diagonalOffsets.map((offset) => `M0 ${offset} L${offset} 0`).join(" ")}`}
        stroke="currentColor"
        strokeWidth=".06"
        strokeDasharray=".4 .3"
        className="text-muted-foreground/55"
      />
      <g className="hidden text-muted-foreground/60 lg:block">
        <path
          d={`M${cap.right} ${cap.top} l2 -2 h2.5`}
          stroke="currentColor"
          strokeWidth=".07"
        />
        <circle cx={cap.right} cy={cap.top} r=".18" fill="currentColor" />
        <text
          x={cap.right + 5.15}
          y={cap.top - 2}
          dominantBaseline="middle"
          fontSize="1.05"
          fill="currentColor"
        >
          Cap {cap.right - cap.left} units
        </text>
      </g>
      <g className="text-muted-foreground/60">
        <path
          d={`M0 ${gridSize + 2} H${gridSize} M-2 0 V${gridSize}`}
          stroke="currentColor"
          strokeWidth=".065"
        />
        <path
          d={`M0 ${gridSize + 2} l.6 -.3 v.6 Z M${gridSize} ${gridSize + 2} l-.6 -.3 v.6 Z M-2 0 l-.3 .6 h.6 Z M-2 ${gridSize} l-.3 -.6 h.6 Z`}
          fill="currentColor"
        />
        <text x={centerX} y={gridSize + 4.3} textAnchor="middle" fontSize="1.05" fill="currentColor">
          {gridSize} units
        </text>
        <text x="-3" y={gridSize / 2} textAnchor="end" dominantBaseline="middle" fontSize="1.05" fill="currentColor">
          {gridSize} units
        </text>
      </g>
    </svg>
  );
}
