import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ImageBackground,
  Image,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation, CompositeNavigationProp, useFocusEffect } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../navigation/AppNavigator';
import { placeImages, type PlaceImageKey } from '../assets/placeImages';
import MapView, { Marker } from 'react-native-maps';

type HomeNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<BottomTabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

const BG = '#0A0F1A';
const CARD = 'rgba(27, 18, 12, 0.96)';
const TEXT = '#FFFFFF';
const SUBTLE = 'rgba(255,255,255,0.74)';
const ACCENT = '#EE9319';
const STROKE = '#EE9319';

function StrokeCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: any;
}) {
  return (
    <View
      style={[
        {
          backgroundColor: CARD,
          borderRadius: 20,
          borderWidth: 1.2,
          borderColor: STROKE,
          padding: 16,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const FACTS: string[] = [
  'Northern Indiana is considered one of the birthplaces of American blues and rock and roll.',
  'Michael Jackson was born in Gary, and his house has become a pilgrimage site for music fans.',
  'Many of Indiana’s old bars have stages built back in the 1960s for local rock bands to perform live.',
  'On the shores of Lake Michigan, informal concerts are often held right on the sand, with generators and car lights.',
  'Some hotels in Gary are decorated in a “vinyl-era” style, with Led Zeppelin and Queen posters in the hallways.',
  'Hammond hosts the annual Steel Strings Festival, where only metal guitars are played.',
  'Old factories in the region are being converted into art spaces, where indie bands perform in the evenings.',
  'In Valparaiso, there is a cafe where the barista plays guitar between orders.',
  'At sunset on Lake Michigan, the sound of the waves echoes the rhythm of drums—locals call it “Nature’s Beat.”',
  'Some pubs in Northern Indiana still keep old vinyl machines with rock classics.',
  'Guitars made of steel can be found in museums in the region, a symbol of the bygone industrial era.',
  'During a night drive on US-12, drivers often notice the glints of neon from old concert posters.',
  'In Indiana cities, you can often find small walls with autographs of local bands.',
  'Northern Indiana is home to more than 30 live music bars that were open until the 1980s.',
  'The first rock festival in the region was held in 1969, when young bands from Chicago performed.',
  'Local guitarists often record tracks in garages—this is how the “Indiana underground sound” style was born.',
  "Some of Gary's buildings still have old illuminated club logos from the 70s on their roofs.",
  "Along the road to South Bend, there's a small restaurant with a guitar sign that can be seen for 2 miles.",
  'In Lake County, they sometimes hold nightly "jam sessions" near old train stations.',
  'Many musicians call the local winds "rock winds" — they add inspiration before a concert.',
  'At the Porter festival every summer there is a "loudest guitar" contest — the winner receives a golden plectrum.',
  'In the town of Chesterton, there is a legend about music that comes from an abandoned stage during a full moon.',
  'In one of the pubs in South Bend, they still keep the microphone that a bluesman used in 1958.',
  'Some old roads in Northern Indiana are still called the "Highway of Guitars" because of the shape of the lanterns.',
  'Many rock concerts in the region use local lighting equipment created by steel mill engineers.',
  'On the outskirts of Gary, you can find murals of legendary rock album covers.',
  'A museum in Hammond has an exhibit dedicated to the history of American touring in the 70s.',
  'In the summer, Crown Point often hosts impromptu open-air evenings, where anyone can play their own song.',
  'Local musicians say that the sound of a guitar sounds better near water — “Lake reverb” has become a local phenomenon.',
  'Northern Indiana is a place where industry meets music, and steel bridges and old bars merge to the rhythm of real Hard Road.',
];

type Place = {
  id: PlaceImageKey;
  title: string;
  coords: string;
  rating: number;
  description: string;
};

const PLACES: Place[] = [
  { id: 'dunes', title: 'Indiana Dunes National Park', coords: '41.6533, -87.0523', rating: 4.9,
    description: 'Northern Indiana is unimaginable without dunes - a place where nature sounds in its own rhythm. Soft sand, salty wind and the constant roar of waves create the feeling of an endless stage. The shore of Lake Michigan looks like it was born for guitar ballads. By day - light, calm and spacious, and at night - romantic glow of bonfires and lively chords from travelers playing under the stars. This is not just a beach - it is part of the soul of Northern Indiana, where nature and music become one.' },
  { id: 'lighthouse', title: 'Michigan City Lighthouse', coords: '41.7312, -86.9056', rating: 4.8,
    description: 'This old lighthouse is a symbol of the coast and one of the most photogenic objects in Northern Indiana. As the sun sets, the sky explodes with shades of red, and the waves reflect orange light. The sounds of the surf here are combined with the wind singing its own rock track. The atmosphere of peace and strength at the same time creates the feeling that you are standing on the border between reality and a scene from your favorite music video. This is a place about harmony, memories and inspiration.' },
  { id: 'valparaiso', title: 'Valparaiso Downtown Square', coords: '41.4742, -87.0611', rating: 4.7,
    description: 'The central square of Valparaiso is the heart of the city, where classical architecture meets musical culture. Blues duos and street musicians often play here, and in the evening the light from the lanterns spills over the cobblestones, creating a romantic scene. Coffee shops are filled with people discussing music and life. This is a place for those looking for energy, drive and comfort at the same time. Valparaiso Square is the melody of calm rock and roll.' },
  { id: 'riverlights', title: 'South Bend River Lights', coords: '41.6769, -86.2510', rating: 4.9,
    description: 'This is one of the most famous night attractions in the entire region. When darkness falls, the St. Joseph River turns into a living symphony of lights - colored rays are reflected in the water, forming a moving neon pattern. Spectators stand on the shore, listening to the water "play" under the lights. The place looks like it was created for an album cover. Here you want to stop, take a deep breath and feel that art can not only be heard, but also seen.' },
  { id: 'progress', title: 'Century of Progress Homes', coords: '41.6925, -86.9821', rating: 4.7,
    description: 'Five architectural masterpieces that have survived from the 1933 exhibition. Their futuristic design perfectly contrasts with the nature around them. Glass facades, smooth lines, soft colors - all this creates the impression that you have fallen into a retro-science fantasy. They symbolize the spirit of change and progress, but in combination with the surrounding dunes they look very poetic. The perfect place for photos that convey the atmosphere of old rock and modern beauty.' },
  { id: 'washington', title: 'Washington Park Beach', coords: '41.7205, -86.9003', rating: 4.8,
    description: 'One of the most famous beaches in the region, combining nature, relaxation and music. In the summer, local bands often play here, creating the feeling of a festival right on the sand. The beach is surrounded by green dunes, and in the evenings the sky is painted in rich purple and orange shades. People come here to relax, listen to the waves, take photos or just sit by the water with headphones. A place where peace and music merge into one chord.' },
  { id: 'barker', title: 'Barker Mansion', coords: '41.7157, -86.9037', rating: 4.6,
    description: 'Barker Mansion is a story frozen in time. The former home of industrialist John Barker has been transformed into a museum that amazes with its architecture. Huge staircases, old interiors, mirrors reflecting the light of lamps - everything resembles footage from a Gothic music video. The atmosphere here is both mysterious and majestic. This is a place for those who love history with a slight touch of drama and art.' },
  { id: 'whihala', title: 'Whihala Beach ', coords: '41.6801, -87.4999', rating: 4.7,
    description: 'A small beach with a beautiful view of Chicago across the lake. Here you always feel the balance between nature and the city. At night, the city lights twinkle in the distance, resembling a concert stage. People come here to find peace after a busy day. An ideal place for evening walks and photos with an atmosphere of peace and light rock.' },
  { id: 'studebaker', title: 'Studebaker National Museum ', coords: '41.6715, -86.2552', rating: 4.8,
    description: 'CA place where technology turns into art. Cars standing under the lights look like sculptures. Chrome, glare, smooth lines - everything resembles the cover of a classic rock album. Here you can feel the spirit of the 50s-70s, when freedom and speed were synonymous with music. For lovers of retro aesthetics and shine, this place will be a real find.' },
  { id: 'crown', title: 'Crown Point Courthouse', coords: '41.4181, -87.3655', rating: 4.9,
    description: 'This building is like something out of a movie. The ancient architecture, tall columns, arches and domes create a sense of grandeur. In the evening, it is illuminated with golden lights, resembling a theater stage. The square near the courthouse often hosts concerts and cultural events, making this place the center of city life. Ideal for those who love history, music and architecture.' },
];

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavProp>();
  const [fact, setFact] = useState<string>('');

  const headerFade = useRef(new Animated.Value(0)).current;
  const headerY = useRef(new Animated.Value(16)).current;
  const mapFade = useRef(new Animated.Value(0)).current;
  const mapY = useRef(new Animated.Value(16)).current;
  const itemAnims = useRef(PLACES.map(() => new Animated.Value(0))).current;

  useFocusEffect(
    React.useCallback(() => {
      const idx = Math.floor(Math.random() * FACTS.length);
      setFact(FACTS[idx]);

      headerFade.setValue(0);
      headerY.setValue(16);
      mapFade.setValue(0);
      mapY.setValue(16);
      itemAnims.forEach(v => v.setValue(0));

      Animated.sequence([
        Animated.parallel([
          Animated.timing(headerFade, { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
          Animated.timing(headerY, { toValue: 0, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(mapFade, { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
          Animated.timing(mapY, { toValue: 0, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        ]),
        Animated.stagger(
          70,
          itemAnims.map(v =>
            Animated.timing(v, { toValue: 1, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true })
          )
        ),
      ]).start();

      return () => {
        headerFade.stopAnimation();
        headerY.stopAnimation();
        mapFade.stopAnimation();
        mapY.stopAnimation();
        itemAnims.forEach(v => v.stopAnimation());
      };
    }, [headerFade, headerY, mapFade, mapY, itemAnims])
  );

  const header = useMemo(
    () => (
      <>
        <Animated.View style={{ opacity: headerFade, transform: [{ translateY: headerY }] }}>
          <StrokeCard style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={require('../assets/image3.png')}
                style={{ width: 81, height: 81, borderRadius: 14, marginRight: 12 }}
                resizeMode="cover"
              />
              <View style={{ flex: 1 }}>
                <Text style={{ color: TEXT, fontSize: 16, fontWeight: '800' }}>Fact:</Text>
                <Text style={{ color: SUBTLE, fontSize: 13, marginTop: 6 }}>{fact}</Text>
              </View>
            </View>
          </StrokeCard>
        </Animated.View>

        <Animated.View style={{ opacity: mapFade, transform: [{ translateY: mapY }] }}>
          <StrokeCard style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <Text style={{ color: TEXT, fontSize: 18, fontWeight: '800' }}>Interactive Map</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Maps')}>
                <Text style={{ color: ACCENT, fontSize: 15, fontWeight: '700' }}>Open</Text>
              </TouchableOpacity>
            </View>

            <View style={{ height: 160, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: STROKE }}>
              <MapView
                style={{ flex: 1 }}
                initialRegion={{
                  latitude: 41.6769,
                  longitude: -86.2510,
                  latitudeDelta: 0.9,
                  longitudeDelta: 1.2,
                }}
                scrollEnabled={false}
                zoomEnabled={false}
                rotateEnabled={false}
                pitchEnabled={false}
              >
                {PLACES.slice(0, 5).map((p) => {
                  const [latStr, lonStr] = p.coords.split(',');
                  const lat = parseFloat(latStr);
                  const lon = parseFloat(lonStr);
                  if (Number.isNaN(lat) || Number.isNaN(lon)) return null;
                  return <Marker key={p.id} coordinate={{ latitude: lat, longitude: lon }} title={p.title} />;
                })}
              </MapView>
            </View>
          </StrokeCard>
        </Animated.View>

        <Animated.Text
          style={{
            color: TEXT,
            fontSize: 18,
            fontWeight: '800',
            marginBottom: 8,
            opacity: mapFade,
            transform: [{ translateY: mapY }],
          }}
        >
          Popular Places
        </Animated.Text>
      </>
    ),
    [fact, navigation, headerFade, headerY, mapFade, mapY]
  );

  const renderPlace = ({ item, index }: { item: Place; index: number }) => {
    const v = itemAnims[index];
    const translateY = v.interpolate({ inputRange: [0, 1], outputRange: [16, 0] });
    const scale = v.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1] });

    return (
      <Animated.View style={{ opacity: v, transform: [{ translateY }, { scale }], marginBottom: 12 }}>
        <StrokeCard>
          <TouchableOpacity onPress={() => navigation.navigate('Detail', { id: item.id })} activeOpacity={0.9}>
            <View style={{ flexDirection: 'row' }}>
              <Image
                source={placeImages[item.id]}
                resizeMode="cover"
                style={{ width: 72, height: 72, borderRadius: 12, marginRight: 12, borderWidth: 1, borderColor: STROKE }}
              />
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={{ color: TEXT, fontSize: 16, fontWeight: '800' }}>{item.title}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
                  <Text style={{ color: ACCENT, fontSize: 14, marginRight: 4 }}>★</Text>
                  <Text style={{ color: SUBTLE, fontSize: 13 }}>{item.rating.toFixed(1)}</Text>
                  <Text style={{ color: 'rgba(255,255,255,0.3)', marginHorizontal: 6 }}>•</Text>
                  <Text style={{ color: SUBTLE, fontSize: 12 }}>{item.coords}</Text>
                </View>
                <Text numberOfLines={2} style={{ color: SUBTLE, fontSize: 13, marginTop: 6 }}>{item.description}</Text>
              </View>
            </View>
          </TouchableOpacity>
        </StrokeCard>
      </Animated.View>
    );
  };

  return (
    <ImageBackground source={require('../assets/background.png')} resizeMode="cover" style={{ flex: 1, backgroundColor: BG }}>
      <FlatList
        contentContainerStyle={{ paddingTop: 20, paddingHorizontal: 16, paddingBottom: 80 }}
        data={PLACES}
        keyExtractor={(i) => i.id}
        ListHeaderComponent={header}
        renderItem={renderPlace}
        showsVerticalScrollIndicator={false}
      />
    </ImageBackground>
  );
}
