import React, { useRef } from 'react';
import {
  Text,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  Share,
  Animated,
  Easing,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

const BG = '#0A0F1A';
const CARD = 'rgba(27, 18, 12, 0.96)';
const STROKE = '#EE9319';
const TEXT = '#FFFFFF';
const SUBTLE = 'rgba(255,255,255,0.74)';
const ACCENT = '#EE9319';

export default function InfoScreen() {
  const intro = useRef(new Animated.Value(0)).current;
  const left = useRef(new Animated.Value(0)).current;
  const right = useRef(new Animated.Value(0)).current;
  const card = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    React.useCallback(() => {
      intro.setValue(0);
      left.setValue(0);
      right.setValue(0);
      card.setValue(0);
      glow.setValue(0);

      Animated.sequence([
        Animated.timing(intro, { toValue: 1, duration: 520, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.stagger(120, [
          Animated.spring(left, { toValue: 1, mass: 0.9, damping: 10, stiffness: 150, useNativeDriver: true }),
          Animated.spring(right, { toValue: 1, mass: 0.9, damping: 10, stiffness: 150, useNativeDriver: true }),
        ]),
        Animated.timing(card, { toValue: 1, duration: 560, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]).start();

      const glowLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(glow, { toValue: 1, duration: 1100, easing: Easing.out(Easing.quad), useNativeDriver: true }),
          Animated.timing(glow, { toValue: 0, duration: 1100, easing: Easing.in(Easing.quad), useNativeDriver: true }),
        ])
      );
      glowLoop.start();

      return () => {
        intro.stopAnimation();
        left.stopAnimation();
        right.stopAnimation();
        card.stopAnimation();
        glow.stopAnimation();
      };
    }, [intro, left, right, card, glow])
  );

  const onShare = async () => {
    await Share.share({
      title: 'Hard Road Rock Stories',
      message:
        'Hard Road Rock Stories — explore places, facts and maps of Northern Indiana. Download and play your own road story!',
    });
  };

  const headerY = intro.interpolate({ inputRange: [0, 1], outputRange: [18, 0] });
  const headerScale = intro.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1] });
  const headerGlow = glow.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

  const leftX = left.interpolate({ inputRange: [0, 1], outputRange: [-120, -73] });
  const leftY = left.interpolate({ inputRange: [0, 1], outputRange: [28, 0] });
  const leftS = left.interpolate({ inputRange: [0, 1], outputRange: [0.86, 1] });

  const rightRot = right.interpolate({ inputRange: [0, 1], outputRange: ['-6deg', '0deg'] });
  const rightY = right.interpolate({ inputRange: [0, 1], outputRange: [36, -28] });
  const rightS = right.interpolate({ inputRange: [0, 1], outputRange: [0.82, 1] });

  const cardY = card.interpolate({ inputRange: [0, 1], outputRange: [40, -24] });
  const cardS = card.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] });
  const cardO = card.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] });

  return (
    <ImageBackground
      source={require('../assets/background.png')}
      resizeMode="cover"
      style={{ flex: 1, backgroundColor: BG }}
    >
      <ScrollView
        contentContainerStyle={{ paddingTop: 20, paddingHorizontal: 16, paddingBottom: 72 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ transform: [{ translateY: headerY }, { scale: headerScale }], opacity: intro }}>
          <Animated.View
            style={{
              borderRadius: 20,
              borderWidth: 1.2,
              borderColor: STROKE,
              paddingVertical: 12,
              paddingHorizontal: 14,
              backgroundColor: 'rgba(10,15,26,0.45)',
              alignItems: 'center',
              overflow: 'hidden',
            }}
          >
            <Animated.View
              pointerEvents="none"
              style={{
                position: 'absolute',
                inset: 0,
                opacity: headerGlow,
                transform: [{ scale: headerGlow.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] }) }],
                borderRadius: 20,
                backgroundColor: 'rgba(238,147,25,0.08)',
              }}
            />
            <Text style={{ color: TEXT, fontSize: 18, fontWeight: '800' }}>Information</Text>
          </Animated.View>
        </Animated.View>

        <Animated.View style={{ alignItems: 'center', marginTop: 40 }}>
        
          <Animated.Image
            source={require('../assets/image3.png')}
            resizeMode="cover"
            style={{
              width: 208,
              height: 208,
              position: 'absolute',
              right: -6,
              bottom: -32,
              borderRadius: 30,
              zIndex: 1,
              transform: [{ rotateZ: rightRot }, { scale: rightS }, { translateY: rightY }],
            }}
          />
         
          <Animated.Image
            source={require('../assets/onb1.png')}
            resizeMode="contain"
            style={{
              width: 440,
              height: 320,
              position: 'relative',
              bottom: -40,
              zIndex: 2,
              transform: [{ translateX: leftX }, { translateY: leftY }, { scale: leftS }],
            }}
          />
        </Animated.View>

        <Animated.View
          style={{
            marginTop: 40,
            transform: [{ translateY: cardY }, { scale: cardS }],
            opacity: cardO,
            zIndex: 10,
            elevation: 12,
          }}
        >
          <Animated.View
            style={{
              backgroundColor: CARD,
              borderRadius: 18,
              borderWidth: 1.2,
              borderColor: STROKE,
              padding: 20,
              shadowColor: '#000',
              shadowOpacity: 0.45,
              shadowRadius: 18,
              shadowOffset: { width: 0, height: 10 },
              elevation: 12,
            }}
          >
            <Text style={{ color: TEXT, fontSize: 18, fontWeight: '800', marginBottom: 12 }}>Read me</Text>
            <Text style={{ color: SUBTLE, fontSize: 14, lineHeight: 20, marginBottom: 18 }}>
              Hard Road Rock Stories is your journey through Northern Indiana in rock and roll style. Explore locations, read facts, find atmospheric places and save your favorite spots on the map. All this – the glow of neon, the sound of guitars and the mood of freedom.
            </Text>
            <TouchableOpacity
              onPress={async () =>
                Share.share({
                  title: 'Hard Road Rock Stories',
                  message:
                    'Hard Road Rock Stories — explore places, facts and maps of Northern Indiana. Download and play your own road story!',
                })
              }
              activeOpacity={0.9}
              style={{
                alignSelf: 'flex-start',
                backgroundColor: ACCENT,
                paddingVertical: 12,
                paddingHorizontal: 20,
                borderRadius: 14,
              }}
            >
              <Text style={{ color: '#121212', fontWeight: '700' }}>Share app</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </ScrollView>
    </ImageBackground>
  );
}
