import React, { useMemo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  ImageBackground,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useSavedIds } from '../store/saved';
import { PLACE_MAP, placeImages, type PlaceImageKey } from '../data/places';

const BG = '#0A0F1A';
const CARD = 'rgba(27, 18, 12, 0.96)';
const TEXT = '#FFFFFF';
const SUBTLE = 'rgba(255,255,255,0.74)';
const STROKE = '#EE9319';
const ACCENT = '#EE9319';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function SavedScreen() {
  const navigation = useNavigation<Nav>();
  const ids = useSavedIds();
  const places = useMemo(() => ids.map((id) => PLACE_MAP[id]).filter(Boolean), [ids]);

  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [fade, places.length]);

  const Header = (
    <View
      style={{
        borderRadius: 20,
        borderWidth: 1.2,
        borderColor: STROKE,
        paddingVertical: 12,
        paddingHorizontal: 14,
        marginBottom: 14,
        backgroundColor: 'rgba(10,15,26,0.45)',
        alignItems: 'center',
      }}
    >
      <Text style={{ color: TEXT, fontSize: 16, fontWeight: '800' }}>Saved Places</Text>
    </View>
  );

  if (places.length === 0) {
    return (
      <ImageBackground
        source={require('../assets/background.png')}
        resizeMode="cover"
        style={{ flex: 1, backgroundColor: BG }}
      >
        <Animated.View
          style={{
            flex: 1,
            paddingTop: 20,
            paddingHorizontal: 16,
            paddingBottom: 28,
            opacity: fade,
            transform: [
              {
                translateY: fade.interpolate({
                  inputRange: [0, 1],
                  outputRange: [16, 0],
                }),
              },
            ],
          }}
        >
          {Header}

          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={{
                color: SUBTLE,
                marginBottom: 24,
                fontSize: 22,
                fontWeight: '800',
                textAlign: 'center',
              }}
            >
              No saved places
            </Text>

            <Image
              source={require('../assets/planet.png')}
              resizeMode="contain"
              style={{ width: 220, height: 220, opacity: 0.95 }}
            />
          </View>
        </Animated.View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground
      source={require('../assets/background.png')}
      resizeMode="cover"
      style={{ flex: 1, backgroundColor: BG }}
    >
      <Animated.View
        style={{
          flex: 1,
          paddingTop: 20,
          paddingHorizontal: 16,
          paddingBottom: 24,
          opacity: fade,
          transform: [
            {
              translateY: fade.interpolate({
                inputRange: [0, 1],
                outputRange: [16, 0],
              }),
            },
          ],
        }}
      >
        <FlatList
          ListHeaderComponent={Header}
          data={places}
          keyExtractor={(p) => p.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate('Detail', { id: item.id as PlaceImageKey })}
              activeOpacity={0.92}
              style={{
                backgroundColor: CARD,
                borderRadius: 18,
                borderWidth: 1.2,
                borderColor: STROKE,
                padding: 12,
                marginBottom: 12,
              }}
            >
              <View style={{ flexDirection: 'row' }}>
                <Image
                  source={placeImages[item.id as PlaceImageKey]}
                  resizeMode="cover"
                  style={{ width: 72, height: 72, borderRadius: 12, marginRight: 12 }}
                />
                <View style={{ flex: 1 }}>
                  <Text numberOfLines={1} style={{ color: TEXT, fontSize: 16, fontWeight: '800' }}>
                    {item.title}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
                    <Text style={{ color: ACCENT, fontSize: 14, marginRight: 4 }}>★</Text>
                    <Text style={{ color: SUBTLE, fontSize: 13 }}>{item.rating.toFixed(1)}</Text>
                    <Text style={{ color: 'rgba(255,255,255,0.3)', marginHorizontal: 6 }}>•</Text>
                    <Text style={{ color: SUBTLE, fontSize: 12 }}>{item.coords}</Text>
                  </View>
                  <Text numberOfLines={2} style={{ color: SUBTLE, fontSize: 13, marginTop: 6 }}>
                    {item.description}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </Animated.View>
    </ImageBackground>
  );
}
