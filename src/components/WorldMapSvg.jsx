import React from 'react';
import { motion } from 'motion/react';

// Curated coarse landmass coordinate clusters (percentage grid on 560x280 viewBox)
const LANDMASS_POLYGONS = [
  // North America
  [48, 42, 132, 82],
  [76, 82, 130, 118],
  [92, 118, 128, 140],
  // Greenland
  [164, 24, 206, 54],
  // South America
  [136, 152, 184, 202],
  [146, 202, 174, 246],
  // Europe
  [248, 38, 322, 86],
  // Africa
  [246, 98, 322, 166],
  [270, 166, 314, 214],
  // Asia
  [326, 34, 466, 96],
  [342, 96, 450, 148],
  [408, 148, 456, 172],
  // Australia
  [432, 184, 502, 232],
  // New Zealand / Pacific
  [514, 224, 526, 240],
];

const DOT_STEP = 9;
const MAP_DOTS = [];

for (let y = 20; y <= 254; y += DOT_STEP) {
  for (let x = 24; x <= 536; x += DOT_STEP) {
    const inside = LANDMASS_POLYGONS.some(([x1, y1, x2, y2]) => {
      if (x < x1 || x > x2 || y < y1 || y > y2) return false;
      // Soften rectangle corners for organic continental silhouettes
      const cx = (x1 + x2) / 2;
      const cy = (y1 + y2) / 2;
      const rx = (x2 - x1) / 2 + 4;
      const ry = (y2 - y1) / 2 + 4;
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      return dx * dx + dy * dy <= 1.08;
    });
    if (inside) {
      MAP_DOTS.push({ x, y });
    }
  }
}

const HUBS = [
  { id: 'houston', name: 'Houston', x: 108, y: 112 },
  { id: 'rotterdam', name: 'Rotterdam', x: 278, y: 66 },
  { id: 'muscat', name: 'Muscat & Sohar HQ', x: 356, y: 128, primary: true },
  { id: 'singapore', name: 'Singapore', x: 422, y: 158 },
];

const ROUTES = [
  'M 356 128 Q 392 140 422 158',
  'M 356 128 Q 315 88 278 66',
  'M 278 66 Q 190 52 108 112',
  'M 356 128 Q 230 148 108 112',
];

export const WorldMapSvg = ({
  showRoutes = false,
  className = '',
  dotColor = '#0F172B',
  opacity = 0.22,
}) => {
  return (
    <svg
      viewBox="0 0 560 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={!showRoutes}
      role={showRoutes ? 'img' : undefined}
      aria-label={showRoutes ? 'Global shipping network connecting Brisbane, Singapore, Rotterdam, and Houston' : undefined}
    >
      {/* Dotted Continents */}
      <g fill={dotColor} opacity={opacity}>
        {MAP_DOTS.map((pt, idx) => (
          <circle key={idx} cx={pt.x} cy={pt.y} r="2.2" />
        ))}
      </g>

      {/* Animated Shipping Route Arcs */}
      {showRoutes && (
        <g>
          {ROUTES.map((d, index) => (
            <motion.path
              key={index}
              d={d}
              stroke="#C87943"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="5 5"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.9 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 1.35,
                delay: 0.2 + index * 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          ))}

          {/* Route Hub Pins */}
          {HUBS.map((hub, index) => (
            <motion.g
              key={hub.id}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.45,
                delay: 0.35 + index * 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
            >
              {/* Soft outer halo */}
              <circle
                cx={hub.x}
                cy={hub.y}
                r={hub.primary ? 12 : 9}
                fill={hub.primary ? '#C87943' : '#0F172B'}
                opacity="0.16"
              />
              {/* Pulsing Radar Ring on Primary HQ */}
              {hub.primary && (
                <motion.circle
                  cx={hub.x}
                  cy={hub.y}
                  r="10"
                  stroke="#C87943"
                  strokeWidth="1.5"
                  fill="none"
                  initial={{ scale: 0.8, opacity: 0.7 }}
                  animate={{ scale: 2.3, opacity: 0 }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                  style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
                />
              )}
              {/* Map pin teardrop */}
              <path
                d={`M ${hub.x} ${hub.y - 2} C ${hub.x - 7} ${hub.y - 10}, ${hub.x - 7} ${hub.y - 18}, ${hub.x} ${hub.y - 18} C ${hub.x + 7} ${hub.y - 18}, ${hub.x + 7} ${hub.y - 10}, ${hub.x} ${hub.y - 2} Z`}
                fill={hub.primary ? '#C87943' : '#0F172B'}
              />
              <circle
                cx={hub.x}
                cy={hub.y - 11.5}
                r="2.6"
                fill="#FFFFFF"
              />
              <circle
                cx={hub.x}
                cy={hub.y}
                r="3"
                fill={hub.primary ? '#C87943' : '#0F172B'}
              />
            </motion.g>
          ))}
        </g>
      )}
    </svg>
  );
};
