import React from 'react';
import Svg, { Rect, Path, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function Analytics({ width = 200, height = 160 }) {
  const bars = [40, 65, 50, 80, 55, 90, 70];
  return (
    <Svg width={width} height={height} viewBox="0 0 200 160" fill="none">
      <Defs>
        <LinearGradient id="barGrad" x1="0" y1="120" x2="0" y2="40">
          <Stop offset="0" stopColor="#8B5CF6" />
          <Stop offset="1" stopColor="#EC4899" />
        </LinearGradient>
      </Defs>
      <Path d="M30 130 H170" stroke="#334155" strokeWidth="1.5" />
      <Path d="M30 130 V40" stroke="#334155" strokeWidth="1.5" />
      {bars.map((h, i) => (
        <Rect
          key={i}
          x={40 + i * 18}
          y={130 - h}
          width={12}
          height={h}
          rx={4}
          fill="url(#barGrad)"
          opacity={0.7 + i * 0.04}
        />
      ))}
      <Path
        d="M46 90 L64 75 L82 82 L100 60 L118 68 L136 50 L154 55"
        stroke="#A855F7"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}
