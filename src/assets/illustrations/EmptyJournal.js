import React from 'react';
import Svg, { Rect, Path, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function EmptyJournal({ width = 200, height = 160 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 200 160" fill="none">
      <Defs>
        <LinearGradient id="bookGrad" x1="40" y1="20" x2="160" y2="140">
          <Stop offset="0" stopColor="#8B5CF6" />
          <Stop offset="1" stopColor="#EC4899" />
        </LinearGradient>
      </Defs>
      <Rect x="50" y="30" width="100" height="110" rx="8" fill="url(#bookGrad)" opacity="0.2" />
      <Rect x="55" y="35" width="90" height="100" rx="6" fill="#1E293B" stroke="#8B5CF6" strokeWidth="1.5" />
      <Path d="M70 55 H130" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <Path d="M70 70 H120" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <Path d="M70 85 H125" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <Circle cx="100" cy="115" r="12" fill="#8B5CF6" opacity="0.3" />
      <Path d="M94 115 L98 119 L106 109" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
