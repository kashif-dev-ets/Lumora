import React from 'react';
import Svg, { Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function Welcome({ width = 220, height = 180 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 220 180" fill="none">
      <Defs>
        <LinearGradient id="welcomeGrad" x1="0" y1="0" x2="220" y2="180">
          <Stop offset="0" stopColor="#8B5CF6" />
          <Stop offset="0.5" stopColor="#A855F7" />
          <Stop offset="1" stopColor="#EC4899" />
        </LinearGradient>
      </Defs>
      <Circle cx="110" cy="90" r="70" fill="url(#welcomeGrad)" opacity="0.1" />
      <Circle cx="80" cy="60" r="4" fill="#A855F7" opacity="0.6" />
      <Circle cx="150" cy="50" r="3" fill="#EC4899" opacity="0.5" />
      <Circle cx="160" cy="110" r="5" fill="#8B5CF6" opacity="0.4" />
      <Circle cx="60" cy="120" r="3" fill="#EC4899" opacity="0.5" />
      <Path
        d="M110 40 C85 40 65 60 65 85 C65 115 110 145 110 145 C110 145 155 115 155 85 C155 60 135 40 110 40Z"
        fill="url(#welcomeGrad)"
      />
      <Circle cx="110" cy="78" r="8" fill="#FFFFFF" opacity="0.95" />
      <Path d="M92 95 Q110 108 128 95" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85" />
    </Svg>
  );
}
