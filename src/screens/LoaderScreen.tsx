import React, { useEffect, useMemo } from 'react';
import { View, ImageBackground, useWindowDimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Loader'>;

const BG = '#0A0F1A';

export default function LoaderScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const SIZE = Math.min(Math.min(width, height) * 0.9, 380);

  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Onboarding'), 5000);
    return () => clearTimeout(t);
  }, [navigation]);

  const GUITAR_HTML = useMemo(
    () => `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"/>
<style>
  :root { --size: ${Math.round(SIZE)}px; }
  html,body{margin:0;padding:0;background:transparent;overflow:hidden;height:100%}
  .stage{position:fixed; inset:0; display:flex; align-items:center; justify-content:center;}
  svg{ width: var(--size); height: var(--size); overflow:visible; }

  .body { fill:#8C5A2E; }
  .body-dark { fill:#6D4423; }
  .hole { fill:#111; }
  .bridge{ fill:#3a2a18; }

  .string {
    stroke:#D9D9D9; stroke-width:1.6; stroke-linecap:round;
    filter: drop-shadow(0 0 1px rgba(255,255,255,0.4));
    transform-origin: 50% 50%;
    animation: vibr 0.21s ease-in-out infinite alternate;
  }
  .string:nth-child(2){ animation-delay:0.02s }
  .string:nth-child(3){ animation-delay:0.04s }
  .string:nth-child(4){ animation-delay:0.06s }
  .string:nth-child(5){ animation-delay:0.08s }
  .string:nth-child(6){ animation-delay:0.10s }

  @keyframes vibr { 0% { transform: translateX(0) } 100% { transform: translateX(1.3px) } }

  .pick {
    fill:#FFD46E; stroke:#a8812b; stroke-width:1;
    transform-origin: 175px 165px;
    animation: pickMove 1.1s cubic-bezier(.36,.07,.19,.97) infinite;
  }
  @keyframes pickMove {
    0%{transform:translate(0,-7px) rotate(-10deg)}
    25%{transform:translate(9px,-2px) rotate(-2deg)}
    40%{transform:translate(14px,0) rotate(2deg)}
    55%{transform:translate(7px,-1px) rotate(-4deg)}
    80%{transform:translate(0,-5px) rotate(-8deg)}
    100%{transform:translate(0,-7px) rotate(-10deg)}
  }

  .ring { fill:none; stroke:#FFD46E; stroke-width:0.6; opacity:.22; animation: ringPulse 1.4s ease-out infinite; transform-origin: 160px 160px; }
  .ring:nth-child(1){ animation-delay: .0s }
  .ring:nth-child(2){ animation-delay: .2s }
  .ring:nth-child(3){ animation-delay: .4s }
  @keyframes ringPulse { 0%{transform:scale(1);opacity:.20}70%{transform:scale(1.25);opacity:.04}100%{transform:scale(1.3);opacity:0} }
</style>
</head>
<body>
  <div class="stage">
    <svg viewBox="0 0 320 320" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Guitar animation">
      <ellipse class="body" cx="140" cy="160" rx="90" ry="110"/>
      <ellipse class="body-dark" cx="210" cy="160" rx="70" ry="90"/>
      <circle class="hole" cx="160" cy="160" r="24"/>
      <circle class="ring" cx="160" cy="160" r="34"/>
      <circle class="ring" cx="160" cy="160" r="42"/>
      <circle class="ring" cx="160" cy="160" r="50"/>
      <rect class="bridge" x="200" y="150" width="26" height="20" rx="3"/>
      <g>
        <line class="string" x1="80" y1="140" x2="226" y2="140"/>
        <line class="string" x1="80" y1="148" x2="226" y2="148"/>
        <line class="string" x1="80" y1="156" x2="226" y2="156"/>
        <line class="string" x1="80" y1="164" x2="226" y2="164"/>
        <line class="string" x1="80" y1="172" x2="226" y2="172"/>
        <line class="string" x1="80" y1="180" x2="226" y2="180"/>
      </g>
      <polygon class="pick" points="170,150 190,166 170,182" />
    </svg>
  </div>
</body>
</html>
`,
    [SIZE]
  );

  return (
    <ImageBackground
      source={require('../assets/background.png')}
      resizeMode="cover"
      style={{ flex: 1, backgroundColor: BG }}
    >
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <WebView
          originWhitelist={['*']}
          source={{ html: GUITAR_HTML }}
          style={{ width: SIZE, height: SIZE, backgroundColor: 'transparent' }}
          containerStyle={{ width: SIZE, height: SIZE, backgroundColor: 'transparent' }}
          pointerEvents="none"
          androidHardwareAccelerationDisabled={false}
        />
      </View>
    </ImageBackground>
  );
}
