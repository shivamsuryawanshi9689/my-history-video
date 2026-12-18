import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const textPop = spring({
    frame: frame - 15,
    fps,
    config: {damping: 12},
  });

  const slideX = interpolate(frame, [0, 20], [-200, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#e5e7eb',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 90,
          fontSize: 64,
          fontWeight: 'bold',
          color: '#111827',
          transform: `scale(${frame >= 15 ? textPop : 0})`,
        }}
      >
        This is a HUGE problem!
      </div>

      <svg
        width="300"
        height="400"
        viewBox="0 0 200 300"
        style={{
          marginTop: 120,
          transform: `translateX(${slideX}px)`,
        }}
      >
        <circle cx="100" cy="60" r="35" fill="#fde68a" stroke="#111827" strokeWidth="5" />
        <circle cx="88" cy="55" r="4" fill="#111827" />
        <circle cx="112" cy="55" r="4" fill="#111827" />
        <path d="M 88 73 Q 100 82 112 73" stroke="#111827" strokeWidth="4" fill="none" />
        <rect x="75" y="95" width="50" height="100" rx="12" fill="#2563eb" stroke="#111827" strokeWidth="5" />
        <line x1="75" y1="120" x2="35" y2="160" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
        <line x1="125" y1="120" x2="180" y2="105" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
        <line x1="88" y1="195" x2="80" y2="275" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
        <line x1="112" y1="195" x2="120" y2="275" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
