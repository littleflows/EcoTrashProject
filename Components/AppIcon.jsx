import React from 'react';
import Svg, { Path, Rect, Circle, Polyline } from 'react-native-svg';

const AppIcon = ({ name, size = 20, color = '#0F9D68' }) => {
  if (name === 'leaf') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
          d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75"
          fill={color}
        />
      </Svg>
    );
  }

  if (name === 'home') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <Path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
      </Svg>
    );
  }

  if (name === 'guide') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Rect x="5" y="3" width="14" height="18" rx="2" />
        <Path d="M9 8h6M9 12h6M9 16h4" strokeLinecap="round" />
      </Svg>
    );
  }

  if (name === 'truck') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Rect x="2" y="6" width="12" height="10" rx="1.5" />
        <Path d="M14 9h4l3 3v4h-7V9z" strokeLinejoin="round" />
        <Circle cx="6.5" cy="18" r="2" />
        <Circle cx="17.5" cy="18" r="2" />
      </Svg>
    );
  }

  if (name === 'gift') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Rect x="3" y="8" width="18" height="4" rx="1" />
        <Path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M12 8v13" />
        <Path d="M12 8c-1.5-3-5-3-5-1s3.5 1 5 1zm0 0c1.5-3 5-3 5-1s-3.5 1-5 1z" />
      </Svg>
    );
  }

  if (name === 'trophy') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Path d="M6 4h12v5a6 6 0 0 1-12 0V4z" />
        <Path d="M6 6H3v2a3 3 0 0 0 3 3M18 6h3v2a3 3 0 0 1-3 3" />
        <Path d="M12 15v5M8 20h8" strokeLinecap="round" />
      </Svg>
    );
  }

  if (name === 'package') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
        <Path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
      </Svg>
    );
  }

  if (name === 'calendar') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Rect x="3" y="5" width="18" height="16" rx="2" />
        <Path d="M16 3v4M8 3v4M3 10h18" strokeLinecap="round" />
      </Svg>
    );
  }

  if (name === 'arrowRight') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2}>
        <Polyline points="5 12 19 12" strokeLinecap="round" />
        <Polyline points="13 6 19 12 13 18" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  }

    if (name === 'leafOutline') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Path
          d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"
          strokeLinejoin="round"
        />
        <Path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" strokeLinecap="round" />
      </Svg>
    );
  }

  if (name === 'recycle') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="m14 16-3 3 3 3" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M8.293 13.596 7.196 9.5 3.1 10.598" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="m13.378 9.633 4.096 1.098 1.097-4.096" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  }

  if (name === 'chip') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Rect x="6" y="6" width="12" height="12" rx="2" />
        <Rect x="9" y="9" width="6" height="6" rx="1" />
        <Path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" strokeLinecap="round" />
      </Svg>
    );
  }

    if (name === 'medal') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M8 14L6 22l4-2 2 2v-8" fill="#10B981" />
        <Path d="M16 14l2 8-4-2-2 2v-8" fill="#059669" />
        <Circle cx="12" cy="9" r="6" fill="#FBBF24" />
        <Circle cx="12" cy="9" r="4.2" fill="#F59E0B" />
        <Path
          d="M12 6.3l.85 1.72 1.9.28-1.37 1.34.32 1.89L12 10.64l-1.7.89.32-1.89-1.37-1.34 1.9-.28L12 6.3z"
          fill="#FEF3C7"
        />
      </Svg>
    );
  }

  if (name === 'sprout') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Path d="M12 20v-8" strokeLinecap="round" />
        <Path d="M12 12C12 8 15 5 19 5c0 4-3 7-7 7z" fill={color} />
        <Path d="M12 14c0-3.5-2.8-6-6.5-6 0 3.5 2.5 6 6.5 6z" fill={color} opacity={0.5} />
        <Path d="M7 20h10" strokeLinecap="round" />
      </Svg>
    );
  }

  if (name === 'phone') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Rect x="7" y="3" width="10" height="18" rx="2" />
        <Circle cx="12" cy="17.5" r="0.8" fill={color} />
      </Svg>
    );
  }

  if (name === 'wallet') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Rect x="3" y="6" width="18" height="13" rx="2.5" fill={color} />
        <Rect x="14" y="10.5" width="7" height="4" rx="1" fill="#E6F7F0" />
        <Circle cx="16.5" cy="12.5" r="1" fill={color} />
      </Svg>
    );
  }

    if (name === 'arrowLeft') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2}>
        <Polyline points="19 12 5 12" strokeLinecap="round" />
        <Polyline points="12 19 5 12 12 5" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  }

  if (name === 'check') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
        <Polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  }

  if (name === 'coin') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Circle cx="10.5" cy="13.5" r="6.5" fill="#A7F3D0" />
        <Path d="M13.5 4a6.5 6.5 0 0 1 6.5 6.5c0 2.1-1 4-2.5 5.2" strokeLinecap="round" />
      </Svg>
    );
  }

  if (name === 'clock') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Circle cx="12" cy="12" r="9" />
        <Polyline points="12 7 12 12 15 14" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  }

  if (name === 'mapPin') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" strokeLinejoin="round" />
        <Circle cx="12" cy="11" r="2.2" />
      </Svg>
    );
  }

  if (name === 'plus') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.4}>
        <Path d="M12 5v14M5 12h14" strokeLinecap="round" />
      </Svg>
    );
  }

  if (name === 'edit') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Path d="M12 20h9" strokeLinecap="round" />
        <Path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" strokeLinejoin="round" />
      </Svg>
    );
  }

    if (name === 'trash') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
        <Polyline points="3 6 5 6 21 6" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" strokeLinejoin="round" />
        <Path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" strokeLinecap="round" />
      </Svg>
    );
  }

  return null;
};

export default AppIcon;