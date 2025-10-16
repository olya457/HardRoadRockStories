import React, { useMemo, useRef, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  Animated,
  Platform,
} from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const BG = 'rgba(18, 12, 8, 0.96)';
const STROKE = '#EE9319';
const ICON_ACTIVE = '#EE9319';
const ICON_INACTIVE = 'rgba(255, 255, 255, 0.7)';

const ICONS: Record<string, any> = {
  Home:  require('../assets/home.png'),
  Maps:  require('../assets/map.png'),
  Saved: require('../assets/bookmark.png'),
  Info:  require('../assets/info.png'),
};

export default function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const scales = useMemo(
    () => state.routes.map(() => new Animated.Value(1)),
    [state.routes.length]
  );

  useEffect(() => {
    state.routes.forEach((_, i) => {
      const focused = state.index === i;
      Animated.spring(scales[i], {
        toValue: focused ? 1.15 : 1,
        useNativeDriver: true,
        friction: 6,
        tension: 110,
      }).start();
    });
  }, [state.index, scales, state.routes]);

  return (
    <SafeAreaView pointerEvents="box-none" style={styles.safe}>
      <View style={styles.shell}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          const onLongPress = () => {
            navigation.emit({ type: 'tabLongPress', target: route.key });
          };

          const iconSource = ICONS[route.name] ?? null;

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={descriptors[route.key]?.options.tabBarAccessibilityLabel}
              onPress={onPress}
              onLongPress={onLongPress}
              activeOpacity={0.85}
              style={styles.item}
              hitSlop={{ top: 16, bottom: 16, left: 24, right: 24 }}
            >
              <Animated.View style={{ transform: [{ scale: scales[index] }] }}>
                <Image
                  source={iconSource}
                  resizeMode="contain"
                  style={{
                    width: 28,
                    height: 28,
                    tintColor: isFocused ? ICON_ACTIVE : ICON_INACTIVE,
                  }}
                />
              </Animated.View>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingBottom: Platform.OS === 'ios' ? 8 : 10,
  },
  shell: {
    marginHorizontal: 16,
    marginBottom: Platform.OS === 'ios' ? 4 : 8,
    height: 76,
    borderRadius: 24,
    backgroundColor: BG,
    borderWidth: 1,
    borderColor: STROKE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 8 } },
      android: { elevation: 8 },
    }),
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
});
