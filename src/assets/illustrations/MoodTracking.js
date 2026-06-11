import React from 'react';
import Svg, { Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function MoodTracking({ width = 200, height = 160 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 200 160" fill="none">
      <Defs>
        <LinearGradient id="moodGrad" x1="0" y1="0" x2="200" y2="160">
          <Stop offset="0" stopColor="#8B5CF6" />
          <Stop offset="1" stopColor="#EC4899" />
        </LinearGradient>
      </Defs>
      <Circle cx="100" cy="80" r="50" fill="url(#moodGrad)" opacity="0.12" />
      <Circle cx="70" cy="70" r="18" fill="#FBBF24" opacity="0.8" />
      <Circle cx="100" cy="60" r="18" fill="#34D399" opacity="0.8" />
      <Circle cx="130" cy="70" r="18" fill="#94A3B8" opacity="0.8" />
      <Circle cx="85" cy="95" r="18" fill="#60A5FA" opacity="0.8" />
      <Circle cx="115" cy="95" r="18" fill="#F87171" opacity="0.8" />
      <Path d="M64 68 Q70 74 76 68" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <Path d="M94 58 Q100 64 106 58" stroke="#065F46" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <Path d="M124 68 Q130 62 136 68" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </Svg>
  );
}
