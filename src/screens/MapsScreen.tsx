import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { PLACES, PLACE_MAP, placeImages } from '../data/places';
import type { PlaceImageKey } from '../data/places';

const { width: W, height: H } = Dimensions.get('window');

const BG = '#0A0F1A';
const TEXT = '#FFFFFF';
const SUBTLE = 'rgba(255,255,255,0.74)';
const CARD_BG = 'rgba(27, 18, 12, 0.96)';
const STROKE = '#EE9319';
const ACCENT = '#EE9319';

type Nav = NativeStackNavigationProp<RootStackParamList>;

function region(lat: number, lon: number, d = 0.18): Region {
  return { latitude: lat, longitude: lon, latitudeDelta: d, longitudeDelta: d };
}

export default function MapsScreen() {
  const navigation = useNavigation<Nav>();
  const mapRef = useRef<MapView>(null);

  const coords = useMemo(
    () =>
      PLACES.map((p) => {
        const [a, b] = p.coords.split(',').map((s) => parseFloat(s.trim()));
        return { id: p.id as PlaceImageKey, lat: a, lon: b };
      }),
    []
  );

  const initialRegion = useMemo(() => {
    const avLat = coords.reduce((s, c) => s + c.lat, 0) / coords.length;
    const avLon = coords.reduce((s, c) => s + c.lon, 0) / coords.length;
    return region(avLat, avLon, 1.6);
  }, [coords]);

  const [selectedId, setSelectedId] = useState<PlaceImageKey | null>(null);
  const selected = selectedId ? PLACE_MAP[selectedId] : null;

  const [currentRegion, setCurrentRegion] = useState<Region>(initialRegion);

  const containerA = useRef(new Animated.Value(0)).current;
  const cardA = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(containerA, {
      toValue: 1,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [containerA]);

  useEffect(() => {
    Animated.timing(cardA, {
      toValue: selected ? 1 : 0,
      duration: 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [selected, cardA]);

  const onMarkerPress = (id: PlaceImageKey, lat: number, lon: number) => {
    setSelectedId(id);
    const target = region(lat, lon, 0.18);
    mapRef.current?.animateToRegion(target, 350);
    setCurrentRegion(target);
  };

  const resetView = () => {
    mapRef.current?.animateToRegion(initialRegion, 400);
    setCurrentRegion(initialRegion);
    setSelectedId(null);
  };

  const zoom = (factor: number) => {
    const next: Region = {
      ...currentRegion,
      latitudeDelta: Math.max(0.005, currentRegion.latitudeDelta * factor),
      longitudeDelta: Math.max(0.005, currentRegion.longitudeDelta * factor),
    };
    setCurrentRegion(next);
    mapRef.current?.animateToRegion(next, 220);
  };

  const mapHeight = Math.min(H * 0.72, W * 1.8);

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
          opacity: containerA,
          transform: [
            {
              translateY: containerA.interpolate({
                inputRange: [0, 1],
                outputRange: [16, 0],
              }),
            },
          ],
        }}
      >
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
          <Text style={{ color: TEXT, fontSize: 16, fontWeight: '800' }}>Interactive Map</Text>
        </View>

        <View
          style={{
            flex: 1,
            backgroundColor: CARD_BG,
            borderRadius: 20,
            borderWidth: 1.2,
            borderColor: STROKE,
            padding: 12,
          }}
        >
          <View
            style={{
              height: mapHeight,
              borderRadius: 16,
              overflow: 'hidden',
            }}
          >
            <View
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 16,
                borderWidth: 1.2,
                borderColor: STROKE,
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />
            <MapView
              ref={mapRef}
              style={{ flex: 1 }}
              mapType="hybrid"
              initialRegion={initialRegion}
              pitchEnabled={false}
              rotateEnabled={false}
              onPress={() => setSelectedId(null)}
              onRegionChangeComplete={(r) => setCurrentRegion(r)}
            >
              {coords.map((c) => (
                <Marker
                  key={c.id}
                  coordinate={{ latitude: c.lat, longitude: c.lon }}
                  pinColor={selectedId === c.id ? ACCENT : '#FFFFFF'}
                  onPress={() => onMarkerPress(c.id, c.lat, c.lon)}
                />
              ))}
            </MapView>

            <View
              pointerEvents="box-none"
              style={{ position: 'absolute', right: 10, top: 10, gap: 8 }}
            >
              <TouchableOpacity
                onPress={() => zoom(0.7)}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  backgroundColor: ACCENT,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#121212', fontSize: 20, fontWeight: '800' }}>＋</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => zoom(1.3)}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  backgroundColor: ACCENT,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#121212', fontSize: 20, fontWeight: '800' }}>－</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={resetView}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  backgroundColor: ACCENT,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#121212', fontSize: 18, fontWeight: '800' }}>⟲</Text>
              </TouchableOpacity>
            </View>

            {!!selected && (
              <Animated.View
                pointerEvents="box-none"
                style={{
                  position: 'absolute',
                  left: 12,
                  right: 12,
                  top: 12,
                  opacity: cardA,
                  transform: [
                    {
                      translateY: cardA.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-8, 0],
                      }),
                    },
                  ],
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.95}
                  onPress={() => navigation.navigate('Detail', { id: selected.id })}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: CARD_BG,
                    borderRadius: 16,
                    borderWidth: 1.2,
                    borderColor: STROKE,
                    padding: 10,
                    shadowColor: '#000',
                    shadowOpacity: 0.35,
                    shadowRadius: 12,
                    shadowOffset: { width: 0, height: 6 },
                    elevation: 8,
                  }}
                >
                  <Image
                    source={placeImages[selected.id]}
                    style={{ width: 122, height: 74, borderRadius: 10, marginRight: 10 }}
                    resizeMode="cover"
                  />
                  <View style={{ flex: 1 }}>
                    <Text
                      numberOfLines={1}
                      style={{ color: TEXT, fontSize: 15, fontWeight: '800', marginBottom: 2 }}
                    >
                      {selected.title}
                    </Text>
                    <Text numberOfLines={1} style={{ color: SUBTLE, fontSize: 12 }}>
                      {selected.coords}
                    </Text>
                    <View
                      style={{
                        alignSelf: 'flex-start',
                        backgroundColor: ACCENT,
                        paddingVertical: 6,
                        paddingHorizontal: 12,
                        borderRadius: 12,
                        marginTop: 6,
                      }}
                    >
                      <Text style={{ color: '#121212', fontWeight: '700' }}>Open</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            )}
          </View>
        </View>
      </Animated.View>
    </ImageBackground>
  );
}
