import React from 'react';
import Svg, { Rect, Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function Memories({ width = 200, height = 160 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 200 160" fill="none">
      <Defs>
        <LinearGradient id="memGrad" x1="0" y1="0" x2="200" y2="160">
          <Stop offset="0" stopColor="#8B5CF6" />
          <Stop offset="1" stopColor="#EC4899" />
        </LinearGradient>
      </Defs>
      <Rect x="40" y="50" width="55" height="45" rx="8" fill="#1E293B" stroke="url(#memGrad)" strokeWidth="1.5" transform="rotate(-8 67 72)" />
      <Rect x="75" y="40" width="55" height="45" rx="8" fill="#1E293B" stroke="url(#memGrad)" strokeWidth="1.5" />
      <Rect x="105" y="55" width="55" height="45" rx="8" fill="#1E293B" stroke="url(#memGrad)" strokeWidth="1.5" transform="rotate(6 132 77)" />
      <Circle cx="102" cy="58" r="6" fill="#8B5CF6" opacity="0.5" />
      <Path d="M88 72 H122" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
      <Path d="M88 80 H115" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}
