import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  Image,
  Share,
  Linking,
  ScrollView,
  Alert,
  Animated,
  Easing,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { PLACE_MAP, placeImages, type PlaceImageKey } from '../data/places';
import MapView, { Marker } from 'react-native-maps';
import { toggleSaved, useSavedIds } from '../store/saved';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const BG = '#0A0F1A';
const CARD_BG = 'rgba(27, 18, 12, 0.96)';
const TEXT = '#FFFFFF';
const SUBTLE = 'rgba(255,255,255,0.74)';
const STROKE = '#EE9319';
const ACCENT = '#EE9319';

export default function DetailScreen({ route, navigation }: Props) {
  const { id } = route.params ?? {};
  const key = (id ?? 'dunes') as PlaceImageKey;
  const meta = useMemo(() => PLACE_MAP[key] ?? PLACE_MAP['dunes'], [key]);

  const [showMap, setShowMap] = useState(false);
  const savedIds = useSavedIds();
  const saved = savedIds.includes(key);

  const [lat, lon] = meta.coords.split(',').map((s) => parseFloat(s.trim()));
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);

  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerY = useRef(new Animated.Value(12)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.stagger(120, [
      Animated.parallel([
        Animated.timing(headerOpacity, { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(headerY, { toValue: 0, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(cardOpacity, { toValue: 1, duration: 520, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(cardY, { toValue: 0, duration: 520, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
    ]).start();
  }, [headerOpacity, headerY, cardOpacity, cardY]);

  const onShare = async () => {
    try {
      const url = hasCoords ? `https://maps.google.com/?q=${lat},${lon}` : 'https://maps.google.com/';
      await Share.share({ title: meta.title, message: `${meta.title}\n${meta.coords}\n${url}` });
    } catch (e) {
      Alert.alert('Share failed', String(e));
    }
  };

  const openExternalMap = () => {
    if (!hasCoords) return;
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
    Linking.openURL(url).catch(() => Alert.alert('Cannot open maps'));
  };

  const onToggleSave = async () => {
    try {
      await toggleSaved(key);
    } catch (e) {
      Alert.alert('Save failed', String(e));
    }
  };

  return (
    <ImageBackground source={require('../assets/background.png')} resizeMode="cover" style={{ flex: 1, backgroundColor: BG }}>
      <ScrollView contentContainerStyle={{ paddingTop: 20, paddingHorizontal: 16, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <Animated.View
          style={{
            borderRadius: 20,
            borderWidth: 1.2,
            borderColor: STROKE,
            paddingVertical: 12,
            paddingHorizontal: 14,
            marginBottom: 14,
            backgroundColor: 'rgba(10,15,26,0.45)',
            opacity: headerOpacity,
            transform: [{ translateY: headerY }],
          }}
        >
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ position: 'absolute', left: 0, paddingRight: 16, flexDirection: 'row', alignItems: 'center' }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Image source={require('../assets/back.png')} style={{ width: 22, height: 22, tintColor: TEXT }} />
            </TouchableOpacity>
            <Text style={{ color: TEXT, fontSize: 16, fontWeight: '800', textAlign: 'center' }}>{meta.title}</Text>
          </View>
        </Animated.View>

        <Animated.View
          style={{
            backgroundColor: CARD_BG,
            borderRadius: 20,
            borderWidth: 1.2,
            borderColor: STROKE,
            padding: 14,
            opacity: cardOpacity,
            transform: [{ translateY: cardY }],
          }}
        >
          <Image source={placeImages[key]} resizeMode="cover" style={{ width: '100%', height: 200, borderRadius: 14, marginBottom: 12 }} />

          <Text style={{ color: TEXT, fontSize: 16, fontWeight: '800', marginBottom: 8 }}>{meta.title}</Text>

          <View style={{ flexDirection: 'row', marginBottom: 10 }}>
            <View style={{ marginRight: 18 }}>
              <Text style={{ color: SUBTLE, fontSize: 12, marginBottom: 4 }}>Rating:</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ color: ACCENT, fontSize: 14, marginRight: 6 }}>★</Text>
                <Text style={{ color: SUBTLE, fontSize: 13 }}>{meta.rating.toFixed(1)}</Text>
              </View>
            </View>

            <View>
              <Text style={{ color: SUBTLE, fontSize: 12, marginBottom: 4 }}>Coordinates:</Text>
              <TouchableOpacity onPress={openExternalMap}>
                <Text style={{ color: '#A6C8FF', fontSize: 13 }}>{meta.coords}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={{ color: SUBTLE, fontSize: 13, lineHeight: 18 }}>{meta.description}</Text>

          {showMap && hasCoords && (
            <View style={{ height: 180, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: STROKE, marginTop: 12 }}>
              <MapView
                style={{ flex: 1 }}
                initialRegion={{ latitude: lat, longitude: lon, latitudeDelta: 0.03, longitudeDelta: 0.03 }}
                scrollEnabled={false}
                zoomEnabled
                rotateEnabled={false}
                pitchEnabled={false}
              >
                <Marker coordinate={{ latitude: lat, longitude: lon }} title={meta.title} />
              </MapView>
            </View>
          )}

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
            <TouchableOpacity onPress={() => setShowMap((v) => !v)} style={{ backgroundColor: ACCENT, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14 }}>
              <Text style={{ color: '#121212', fontWeight: '700' }}>{showMap ? 'Close map' : 'Map'}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onShare} style={{ backgroundColor: ACCENT, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14 }}>
              <Text style={{ color: '#121212', fontWeight: '700' }}>Share</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onToggleSave} style={{ backgroundColor: ACCENT, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14 }}>
              <Text style={{ color: '#121212', fontWeight: '700' }}>{saved ? 'Saved' : 'Save'}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </ImageBackground>
  );
}
