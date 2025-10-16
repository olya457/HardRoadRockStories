import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const BG = '#0A0F1A';
const TEXT = '#FFFFFF';
const SUBTLE = 'rgba(255,255,255,0.75)';
const CARD_BG = 'rgba(27, 18, 12, 0.96)';
const CARD_STROKE = 'rgba(255, 200, 130, 0.35)';
const BTN = '#EE9319';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }: Props) {
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const slides = useMemo(
    () => [
      {
        key: 's1',
        title: 'Hello!',
        desc:
          'I am your rock guide to Northern Indiana. Together we will delve into the loudest legends, iconic places and the real atmosphere of Hard Rock land.',
        btn: 'Next',
        img: require('../assets/onb1.png'),
      },
      {
        key: 's2',
        title: 'Explore',
        desc:
          'Here you will find the most interesting points, photos, descriptions and travel coordinates. Each place has its own story, and I will show you where the real rock mood is born!',
        btn: 'Okay',
        img: require('../assets/onb2.png'),
      },
      {
        key: 's3',
        title: 'Discover and save',
        desc:
          'Save your favorite locations, read interesting facts – and your own Hard Road Story will become part of the Indiana legend!',
        btn: 'Start',
        img: require('../assets/onb3.png'),
      },
    ],
    []
  );

  const imgOpacity = useRef(new Animated.Value(0)).current;
  const imgTranslateY = useRef(new Animated.Value(-24)).current;
  const imgScale = useRef(new Animated.Value(0.94)).current;
  const floatY = useRef(new Animated.Value(0)).current; 
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(24)).current;
  const btnScale = useRef(new Animated.Value(0.92)).current;
  const progress = useRef(new Animated.Value(1 / slides.length)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatY, { toValue: -4, duration: 1500, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(floatY, { toValue: 0,  duration: 1500, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [floatY]);

  const animateIn = () => {
    imgOpacity.setValue(0);
    imgTranslateY.setValue(-24);
    imgScale.setValue(0.94);
    cardOpacity.setValue(0);
    cardTranslateY.setValue(24);
    btnScale.setValue(0.92);

    Animated.parallel([
      Animated.timing(imgOpacity,   { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(imgTranslateY,{ toValue: 0, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(imgScale,     { toValue: 1, duration: 520, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(cardOpacity,  { toValue: 1, duration: 380, delay: 90, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(cardTranslateY,{toValue: 0, duration: 380, delay: 90, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.spring(btnScale,     { toValue: 1, friction: 6, tension: 110, useNativeDriver: true }),
    ]).start();
  };

  const animateOut = (onEnd: () => void) => {
    Animated.parallel([
      Animated.timing(imgOpacity,   { toValue: 0, duration: 220, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
      Animated.timing(cardOpacity,  { toValue: 0, duration: 200, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
      Animated.timing(cardTranslateY,{toValue: 10, duration: 200, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
      Animated.timing(imgTranslateY,{ toValue: -10, duration: 200, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
    ]).start(({ finished }) => finished && onEnd());
  };

  useEffect(() => {
    animateIn();
  }, []);

  const goNext = () => {
    if (index < slides.length - 1) {
      animateOut(() => {
        const next = index + 1;
        setIndex(next);
        Animated.timing(progress, {
          toValue: (next + 1) / slides.length,
          duration: 260,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: false,
        }).start();

        listRef.current?.scrollToIndex({ index: next, animated: false }); 
        requestAnimationFrame(animateIn);
      });
    } else {
      navigation.replace('MainTabs');
    }
  };

  const renderItem = ({ item, index: itemIndex }: { item: (typeof slides)[number]; index: number }) => {
    const isActive = itemIndex === index;

    const imgW = Math.min(SCREEN_W * 0.9, 420);
    const imgH = Math.min(SCREEN_H * 0.52, 460);

    return (
      <View style={{ width: SCREEN_W, alignItems: 'center' }}>
        <Animated.View
          style={{
            width: SCREEN_W,
            alignItems: 'center',
            marginTop: Math.max(16, SCREEN_H * 0.05),
            opacity: isActive ? imgOpacity : 0,
            transform: [
              { translateY: isActive ? Animated.add(imgTranslateY, floatY) : new Animated.Value(0) },
              { scale: isActive ? imgScale : 1 },
            ],
          }}
        >
          <Image source={item.img} resizeMode="contain" style={{ width: imgW, height: imgH }} />
        </Animated.View>

        <Animated.View
          style={{
            width: SCREEN_W - 20,
            backgroundColor: CARD_BG,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: CARD_STROKE,
            padding: 22,
            marginTop: 8,
            marginBottom: Math.max(40, SCREEN_H * 0.04),
            opacity: isActive ? cardOpacity : 0,
            transform: [{ translateY: isActive ? cardTranslateY : 0 }],
          }}
        >
          <Text style={{ color: TEXT, fontSize: 28, fontWeight: '800', marginBottom: 10 }}>{item.title}</Text>
          <Text style={{ color: SUBTLE, fontSize: 16, lineHeight: 22 }}>{item.desc}</Text>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
  
            <View
              style={{
                height: 6,
                flex: 1,
                marginRight: 12,
                backgroundColor: 'rgba(255,255,255,0.18)',
                borderRadius: 999,
                overflow: 'hidden',
              }}
            >
              <Animated.View
                style={{
                  width: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  }),
                  height: '100%',
                  backgroundColor: '#FFFFFF',
                  opacity: 0.9,
                }}
              />
            </View>

            <Animated.View style={{ transform: [{ scale: isActive ? btnScale : 1 }] }}>
              <TouchableOpacity
                onPress={goNext}
                activeOpacity={0.9}
                style={{
                  backgroundColor: BTN,
                  paddingVertical: 13,
                  paddingHorizontal: 20,
                  borderRadius: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  minWidth: 100,
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#111', fontSize: 16, fontWeight: '700' }}>{item.btn}</Text>
                <Text style={{ color: '#111', fontSize: 18, marginTop: -1 }}>{'→'}</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Animated.View>
      </View>
    );
  };

  return (
    <ImageBackground
      source={require('../assets/background.png')}
      resizeMode="cover"
      style={{ flex: 1, backgroundColor: BG }}
    >
      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(s) => s.key}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        scrollEnabled={false}       
        showsHorizontalScrollIndicator={false}
        bounces={false}
        extraData={index}
        getItemLayout={(_, i) => ({ length: SCREEN_W, offset: SCREEN_W * i, index: i })}
        initialScrollIndex={0}
      />
    </ImageBackground>
  );
}
