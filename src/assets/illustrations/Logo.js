import React from 'react';
import Svg, { Defs, LinearGradient, Stop, Circle, Path } from 'react-native-svg';

export default function Logo({ size = 80 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="lumoraGrad" x1="0" y1="0" x2="100" y2="100">
          <Stop offset="0" stopColor="#8B5CF6" />
          <Stop offset="0.5" stopColor="#A855F7" />
          <Stop offset="1" stopColor="#EC4899" />
        </LinearGradient>
      </Defs>
      <Circle cx="50" cy="50" r="46" fill="url(#lumoraGrad)" opacity="0.15" />
      <Circle cx="50" cy="50" r="38" stroke="url(#lumoraGrad)" strokeWidth="2" fill="none" opacity="0.4" />
      <Path
        d="M50 22 C38 22 30 32 30 44 C30 58 50 72 50 72 C50 72 70 58 70 44 C70 32 62 22 50 22Z"
        fill="url(#lumoraGrad)"
      />
      <Circle cx="50" cy="42" r="6" fill="#FFFFFF" opacity="0.9" />
      <Path
        d="M35 55 Q50 62 65 55"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </Svg>
  );
}
