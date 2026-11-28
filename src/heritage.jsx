import React from 'react';

// Xhosa beadwork palette. Original geometry drawn for this site, not taken from any brand's designs.
export const BEAD = {
  ink: '#111110',
  ochre: '#B14B22', // umbhaco ochre, same as --sienna
  turquoise: '#2A7F8E',
  white: '#F7F3EA',
};

// Ikhwezi: the morning star. Four two-tone beadwork kites with turquoise diagonals and a white centre bead.
export const StarMark = ({ size = 32, title = 'Khwezi Flatela', className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={title} className={className}>
    <title>{title}</title>
    {[45, 135, 225, 315].map((r) => (
      <polygon key={`d${r}`} points="32,13 35,28.5 32,32 29,28.5" fill={BEAD.turquoise} transform={`rotate(${r} 32 32)`} />
    ))}
    {[0, 90, 180, 270].map((r) => (
      <g key={`k${r}`} transform={`rotate(${r} 32 32)`}>
        <polygon points="32,3 32,32 27.2,27.2" fill={BEAD.ink} />
        <polygon points="32,3 36.8,27.2 32,32" fill={BEAD.ochre} />
      </g>
    ))}
    <circle cx="32" cy="32" r="3.4" fill={BEAD.white} stroke={BEAD.ink} strokeWidth="1.2" />
  </svg>
);

// A strip of beadwork triangles between two thin white lines, like the braid on umbhaco cloth.
export const BeadBand = ({ height = 14, id = 'bead', className = '', style = {} }) => (
  <svg width="100%" height={height} className={className} style={{ display: 'block', ...style }} aria-hidden="true">
    <defs>
      <pattern id={id} width="28" height="14" patternUnits="userSpaceOnUse" patternTransform={`scale(${height / 14})`}>
        <rect width="28" height="14" fill={BEAD.ink} />
        <polygon points="0,12 7,2.5 14,12" fill={BEAD.ochre} />
        <polygon points="14,2.5 21,12 28,2.5" fill={BEAD.turquoise} />
        <circle cx="7" cy="9.2" r="1.3" fill={BEAD.white} />
        <circle cx="21" cy="5.3" r="1.3" fill={BEAD.white} />
        <rect y="0.4" width="28" height="0.9" fill={BEAD.white} />
        <rect y="12.7" width="28" height="0.9" fill={BEAD.white} />
      </pattern>
    </defs>
    <rect width="100%" height={height} fill={`url(#${id})`} />
  </svg>
);

// Small bead diamond used as a timeline marker.
export const BeadDot = ({ color = BEAD.ochre, size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
    <polygon points="6,0 12,6 6,12 0,6" fill={color} />
    <circle cx="6" cy="6" r="1.6" fill={BEAD.white} />
  </svg>
);
