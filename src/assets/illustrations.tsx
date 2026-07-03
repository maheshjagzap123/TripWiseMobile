import React from 'react';
import Svg, {
  Path,
  Circle,
  Rect,
  G,
  Defs,
  LinearGradient,
  Stop,
  Line,
} from 'react-native-svg';
import { useTheme } from '../theme/ThemeContext';

interface IllustrationProps {
  width?: number;
  height?: number;
}

export const SplashIllustration: React.FC<IllustrationProps> = ({ width = 240, height = 240 }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <Svg width={width} height={height} viewBox="0 0 240 240" fill="none">
      <Defs>
        <LinearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={c.primary} />
          <Stop offset="100%" stopColor={c.secondary} />
        </LinearGradient>
        <LinearGradient id="sunGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor={c.accent} stopOpacity={0.8} />
          <Stop offset="100%" stopColor={c.accent} stopOpacity={0.2} />
        </LinearGradient>
      </Defs>

      {/* Sun/Globe behind */}
      <Circle cx="120" cy="120" r="70" fill="url(#sunGrad)" />

      {/* Mountains */}
      <Path
        d="M30 180 L90 90 L140 160 L180 110 L220 180 Z"
        fill={theme.dark ? '#1E293B' : '#FFFFFF'}
        stroke={c.border}
        strokeWidth="2"
      />
      <Path
        d="M80 180 L130 100 L180 180 Z"
        fill={theme.dark ? '#334155' : '#E2E8F0'}
        stroke={c.border}
        strokeWidth="2"
      />

      {/* Clouds */}
      <Path
        d="M50 80 Q60 65 75 70 Q90 60 100 75 Q110 75 110 85 L50 85 Z"
        fill={theme.dark ? '#334155' : '#E2E8F0'}
        opacity="0.7"
      />
      <Path
        d="M140 60 Q150 45 165 50 Q180 40 190 55 Q200 55 200 65 L140 65 Z"
        fill={c.card}
        opacity="0.9"
      />

      {/* Flying Paper Plane */}
      <G transform="translate(110, 65) rotate(-15) scale(0.8)">
        <Path
          d="M0 20 L40 0 L15 25 L10 35 L12 25 Z"
          fill="url(#bgGrad)"
        />
        <Path
          d="M0 20 L40 0 L15 25 Z"
          fill={c.secondary}
          opacity="0.5"
        />
      </G>

      {/* Paths/Globe grid lines */}
      <Path
        d="M 50 180 Q 120 210 190 180"
        stroke={c.secondary}
        strokeWidth="3"
        strokeDasharray="6,6"
      />
    </Svg>
  );
};

export const WelcomeIllustration: React.FC<IllustrationProps> = ({ width = 280, height = 220 }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <Svg width={width} height={height} viewBox="0 0 280 220" fill="none">
      <Defs>
        <LinearGradient id="planeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor={c.primary} />
          <Stop offset="100%" stopColor={c.secondary} />
        </LinearGradient>
      </Defs>

      {/* Background Rings */}
      <Circle cx="140" cy="110" r="90" stroke={c.border} strokeWidth="1" strokeDasharray="4 4" />
      <Circle cx="140" cy="110" r="60" stroke={c.border} strokeWidth="1.5" />

      {/* Compass Needle or plane shadow */}
      <Path
        d="M80 150 Q140 180 200 150"
        stroke={c.textMuted}
        strokeWidth="2"
        strokeDasharray="4 4"
      />

      {/* Luggage bag */}
      <G transform="translate(50, 110)">
        <Rect x="0" y="10" width="50" height="40" rx="8" fill={c.card} stroke={c.border} strokeWidth="2" />
        <Path d="M15 10 V5 Q15 0 25 0 Q35 0 35 5 V10" stroke={c.border} strokeWidth="2" fill="none" />
        {/* Luggage Tag */}
        <Circle cx="40" cy="22" r="3" fill={c.accent} />
        <Rect x="8" y="18" width="10" height="25" rx="2" fill={c.secondary} opacity="0.8" />
        {/* Stickers */}
        <Rect x="25" y="25" width="15" height="15" rx="3" fill={c.primary} opacity="0.15" />
      </G>

      {/* Big Plane */}
      <G transform="translate(110, 50) rotate(-10)">
        <Path
          d="M10 30 Q 30 10 70 20 L95 10 Q105 12 100 22 L85 35 L90 50 Q85 55 80 50 L75 35 L40 40 L30 55 Q25 58 22 55 L25 40 L10 35 Z"
          fill="url(#planeGrad)"
        />
        {/* Plane Window dots */}
        <Circle cx="45" cy="26" r="1.5" fill="#FFFFFF" />
        <Circle cx="55" cy="28" r="1.5" fill="#FFFFFF" />
        <Circle cx="65" cy="30" r="1.5" fill="#FFFFFF" />
      </G>

      {/* Map Pin */}
      <G transform="translate(190, 100)">
        <Path
          d="M15 0 C6.7 0 0 6.7 0 15 C0 26.2 15 40 15 40 C15 40 30 26.2 30 15 C30 6.7 23.3 0 15 0 Z"
          fill={c.danger}
        />
        <Circle cx="15" cy="15" r="6" fill="#FFFFFF" />
      </G>
    </Svg>
  );
};

export const LoginIllustration: React.FC<IllustrationProps> = ({ width = 200, height = 150 }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <Svg width={width} height={height} viewBox="0 0 200 150" fill="none">
      <Defs>
        <LinearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={c.secondary} />
          <Stop offset="100%" stopColor={c.primary} />
        </LinearGradient>
      </Defs>

      {/* Decorative Grid */}
      <Circle cx="100" cy="75" r="50" fill={c.transparentBg} />

      {/* Shield/Safe key */}
      <G transform="translate(75, 40)">
        <Path
          d="M25 0 L45 10 V30 C45 42.5 25 55 25 55 C25 55 5 42.5 5 30 V10 Z"
          fill="url(#shieldGrad)"
        />
        {/* Key icon on shield */}
        <Circle cx="25" cy="20" r="6" stroke="#FFFFFF" strokeWidth="3" fill="none" />
        <Path d="M25 26 V38 M21 34 H29 M21 38 H29" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </G>

      {/* Sparkles */}
      <Circle cx="60" cy="40" r="3" fill={c.accent} />
      <Circle cx="145" cy="95" r="4" fill={c.accent} />
      <Circle cx="130" cy="35" r="2.5" fill={c.secondary} />
    </Svg>
  );
};

export const OtpIllustration: React.FC<IllustrationProps> = ({ width = 200, height = 150 }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <Svg width={width} height={height} viewBox="0 0 200 150" fill="none">
      <Defs>
        <LinearGradient id="lockGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor={c.accent} />
          <Stop offset="100%" stopColor="#F59E0B" />
        </LinearGradient>
      </Defs>

      {/* Phone Silhouette background */}
      <Rect x="70" y="25" width="60" height="100" rx="10" fill={c.card} stroke={c.border} strokeWidth="2.5" />
      <Line x1="90" y1="32" x2="110" y2="32" stroke={c.border} strokeWidth="3" strokeLinecap="round" />

      {/* Speech bubble/SMS code indicator */}
      <G transform="translate(45, 50)">
        <Rect x="0" y="0" width="110" height="40" rx="12" fill={theme.dark ? '#334155' : '#E2E8F0'} />
        {/* Bubble pointer */}
        <Path d="M55 40 L60 48 L65 40 Z" fill={theme.dark ? '#334155' : '#E2E8F0'} />
        
        {/* SMS characters mock */}
        <Circle cx="25" cy="20" r="3" fill={c.primary} />
        <Circle cx="37" cy="20" r="3" fill={c.primary} />
        <Circle cx="49" cy="20" r="3" fill={c.primary} />
        <Circle cx="61" cy="20" r="3" fill={c.primary} />
        <Circle cx="73" cy="20" r="3" fill={c.primary} />
        <Circle cx="85" cy="20" r="3" fill={c.primary} />
      </G>

      {/* Small Lock */}
      <G transform="translate(115, 85)">
        <Rect x="0" y="12" width="28" height="20" rx="4" fill="url(#lockGrad)" />
        <Path d="M6 12 V7 Q6 2 14 2 Q22 2 22 7 V12" stroke={c.accent} strokeWidth="2.5" fill="none" />
      </G>
    </Svg>
  );
};

export const CompleteProfileIllustration: React.FC<IllustrationProps> = ({ width = 180, height = 140 }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <Svg width={width} height={height} viewBox="0 0 180 140" fill="none">
      {/* Circle backdrop */}
      <Circle cx="90" cy="70" r="45" fill={c.transparentBg} />

      {/* Profile/ID Card silhouette */}
      <G transform="translate(50, 30)">
        <Rect x="0" y="0" width="80" height="80" rx="16" fill={c.card} stroke={c.border} strokeWidth="2" />
        <Circle cx="40" cy="32" r="16" fill={c.border} />
        {/* User chest */}
        <Path d="M22 62 Q40 50 58 62" stroke={c.border} strokeWidth="4" strokeLinecap="round" fill="none" />
      </G>

      {/* Edit pencil badge */}
      <G transform="translate(105, 80)">
        <Circle cx="12" cy="12" r="14" fill={c.primary} />
        {/* Pencil icon */}
        <Path
          d="M6 14 L14 6 L18 10 L10 18 L6 18 Z"
          fill="#FFFFFF"
        />
      </G>
    </Svg>
  );
};

export const ErrorIllustration: React.FC<IllustrationProps> = ({ width = 160, height = 120 }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <Svg width={width} height={height} viewBox="0 0 160 120" fill="none">
      <Circle cx="80" cy="60" r="40" fill={c.transparentBg} />
      <G transform="translate(60, 40)">
        <Circle cx="20" cy="20" r="18" stroke={c.danger} strokeWidth="3.5" fill="none" />
        {/* X Mark */}
        <Path d="M12 12 L28 28 M28 12 L12 28" stroke={c.danger} strokeWidth="3.5" strokeLinecap="round" />
      </G>
    </Svg>
  );
};

export const SuccessIllustration: React.FC<IllustrationProps> = ({ width = 160, height = 120 }) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <Svg width={width} height={height} viewBox="0 0 160 120" fill="none">
      <Circle cx="80" cy="60" r="40" fill={c.transparentBg} />
      <G transform="translate(60, 40)">
        <Circle cx="20" cy="20" r="18" stroke={c.success} strokeWidth="3.5" fill="none" />
        {/* Checkmark */}
        <Path d="M12 20 L18 26 L28 14" stroke={c.success} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </G>
    </Svg>
  );
};
