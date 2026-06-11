import React from 'react';
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function Notifications({ width = 200, height = 160 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 200 160" fill="none">
      <Defs>
        <LinearGradient id="bellGrad" x1="60" y1="30" x2="140" y2="130">
          <Stop offset="0" stopColor="#8B5CF6" />
          <Stop offset="1" stopColor="#EC4899" />
        </LinearGradient>
      </Defs>
      <Path
        d="M100 35 C80 35 70 50 70 65 V90 C70 95 65 100 60 105 H140 C135 100 130 95 130 90 V65 C130 50 120 35 100 35Z"
        fill="url(#bellGrad)"
        opacity="0.85"
      />
      <Path d="M85 105 C85 115 92 122 100 122 C108 122 115 115 115 105" stroke="#A855F7" strokeWidth="2.5" fill="none" />
      <Circle cx="125" cy="50" r="10" fill="#EC4899" />
      <Path d="M121 50 H129 M125 46 V54" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}
