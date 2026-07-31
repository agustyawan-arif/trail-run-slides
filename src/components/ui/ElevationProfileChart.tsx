import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { trailRoutes } from '@/data/trail-data';

type DataPoint = { distance: number; elevation: number };

export const ElevationProfileChart = ({ step }: { step: number }) => {
  const routeMapping = [
    { sourceName: 'Suunto Running Route',         color: '#6E9FB2', label: 'Semanggi Loop' },
    { sourceName: 'Cisadon Trail',                color: '#8DA37A', label: 'Cisadon Trail' },
    { sourceName: 'Bandung Ultra 100 - Jayagiri', color: '#F28C52', label: 'Jayagiri 27K' },
    { sourceName: 'Semarang Regency Trail Run',   color: '#F3F0E8', label: 'Merbabu Sky Race' },
  ];

  const routes = useMemo(() => routeMapping.map((r, i) => {
    const raw = trailRoutes.find(t => t.name === r.sourceName);
    return {
      id: `route-${i}`,
      color: r.color,
      label: r.label,
      distanceKm: raw?.distanceKm ?? 0,
      points: (raw?.points ?? []) as DataPoint[],
    };
  }), []);

  const { yMin, yMax, xMax } = useMemo(() => {
    const elev = routes.flatMap(r => r.points.map(p => p.elevation));
    const dist = routes.flatMap(r => r.points.map(p => p.distance));
    if (!elev.length) return { yMin: 0, yMax: 2000, xMax: 30 };
    const max = Math.max(...elev);
    return { yMin: 0, yMax: max * 1.08, xMax: Math.max(...dist) };
  }, [routes]);

  const BASELINE_Y = 45;
  const TOP_Y      = 5;
  const toX = (d: number) => (d / xMax) * 100;
  const toY = (e: number) => BASELINE_Y - ((e - yMin) / (yMax - yMin)) * (BASELINE_Y - TOP_Y);

  const getPath = (pts: DataPoint[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.distance).toFixed(2)} ${toY(p.elevation).toFixed(2)}`).join(' ');

  const getArea = (pts: DataPoint[]) => {
    if (!pts.length) return '';
    const bl   = toY(yMin).toFixed(2);
    const line = getPath(pts);
    const lx   = toX(pts[pts.length - 1].distance).toFixed(2);
    const fx   = toX(pts[0].distance).toFixed(2);
    return `${line} L ${lx} ${bl} L ${fx} ${bl} Z`;
  };

  const xTicks = useMemo(() => {
    const iv = xMax > 20 ? 5 : 2;
    return Array.from({ length: Math.floor(xMax / iv) + 1 }, (_, i) => i * iv);
  }, [xMax]);

  const yTicks = useMemo(() => {
    const s = Math.ceil((yMax / 4) / 100) * 100;
    const t: number[] = [];
    for (let v = 0; v <= yMax; v += s) t.push(v);
    return t;
  }, [yMax]);

  return (
    // Outer flex column: chart row + x-label row
    <div className="w-full h-full flex flex-col">

      {/* Main chart row: Y labels + SVG */}
      <div className="flex flex-1 min-h-0 gap-0">

        {/* Y-axis labels */}
        <div className="relative flex-shrink-0" style={{ width: 52 }}>
          {yTicks.map(v => (
            <span
              key={v}
              className="absolute text-[10px] text-stone font-mono text-right"
              style={{
                right: 8,
                bottom: `${((v - yMin) / (yMax - yMin)) * (100 - BASELINE_Y) + (100 - BASELINE_Y)}%`,
                transform: 'translateY(50%)',
              }}
            >
              +{Math.round(v)} m
            </span>
          ))}
        </div>

        {/* SVG chart */}
        <div className="flex-1 relative">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              {routes.map((route, i) =>
                step >= i + 1 ? (
                  <clipPath key={`clip-${route.id}`} id={`clip-${route.id}`}>
                    <motion.rect
                      x="0" y="-5" height="110"
                      initial={{ width: 0 }}
                      animate={{ width: 100 }}
                      transition={{ duration: 3.5, ease: 'easeInOut' }}
                    />
                  </clipPath>
                ) : null
              )}
            </defs>

            {/* Subtle horizontal grid at Y ticks */}
            {yTicks.map(v => (
              <line
                key={v}
                x1="0" y1={toY(v).toFixed(2)} x2="100" y2={toY(v).toFixed(2)}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="0.3"
                strokeDasharray="2 2"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {/* Baseline (0 m) */}
            <line
              x1="0" y1={toY(0).toFixed(2)} x2="100" y2={toY(0).toFixed(2)}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="0.8"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />

            <g>
              {xTicks.map(v => (
                <text
                  key={v}
                  x={toX(v)}
                  y={toY(0) + 4}
                  textAnchor="middle"
                  fontSize="0.9"
                  fill="rgba(180,170,155,0.7)"
                  style={{ fontFamily: 'monospace' }}
                >
                  {v} km
                </text>
              ))}
            </g>

            {/* Routes */}
            {routes.map((route, i) => {
              const isActive  = step >= i + 1;
              const isCurrent = step === i + 1;
              if (!isActive) return null;
              const path = getPath(route.points);
              const area = getArea(route.points);
              return (
                <g key={route.id} clipPath={`url(#clip-${route.id})`}>
                  <path d={area} fill={route.color} fillOpacity={0.2} />
                  <path
                    d={path}
                    fill="none"
                    stroke={route.color}
                    strokeOpacity={0.95}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    style={{ strokeWidth: isCurrent ? 2.5 : 1.5 }}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>


      {/* Route legend */}
      <div className="absolute top-0 right-0 flex flex-col gap-2 items-end z-10">
        {routes.map((route, i) => {
          const isActive  = step >= i + 1;
          const isCurrent = step === i + 1;
          return (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: isActive ? (isCurrent ? 1 : 0.5) : 0, x: isActive ? 0 : 20 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 bg-near-black/50 px-4 py-2 rounded-full backdrop-blur border border-white/5 pointer-events-none"
            >
              <div className="w-5 h-0.5 rounded-full" style={{ backgroundColor: route.color }} />
              <span className="font-sans text-sm font-bold" style={{ color: isCurrent ? '#fff' : route.color }}>
                {route.label}
              </span>
              <span className="text-xs text-stone font-mono">{route.distanceKm} km</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
