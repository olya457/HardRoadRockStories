import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import type { PlaceImageKey } from '../data/places';

const KEY = 'saved_place_ids';

let savedIds: PlaceImageKey[] = [];
let initialized = false;

type Listener = () => void;
const listeners = new Set<Listener>();
const emit = () => listeners.forEach((l) => l());

async function initOnce() {
  if (initialized) return;
  initialized = true;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const parsed: PlaceImageKey[] = raw ? JSON.parse(raw) : [];
    savedIds = Array.isArray(parsed) ? parsed : [];
    emit();
  } catch {
    savedIds = [];
    emit();
  }
}
void initOnce();

export async function getSavedIds(): Promise<PlaceImageKey[]> {
  await initOnce();
  return savedIds;
}

async function persist(ids: PlaceImageKey[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(ids));
}

export async function toggleSaved(id: PlaceImageKey): Promise<boolean> {
  await initOnce();
  const has = savedIds.includes(id);
  const next = has ? savedIds.filter((x) => x !== id) : [...savedIds, id];

  savedIds = next;
  await persist(savedIds);
  emit();
  return !has;
}

export function isSaved(id: PlaceImageKey): boolean {
  return savedIds.includes(id);
}

export function useSavedIds(): PlaceImageKey[] {
  const subscribe = (onStoreChange: () => void) => {
    listeners.add(onStoreChange);
    initOnce().then(onStoreChange).catch(onStoreChange);
    return () => listeners.delete(onStoreChange);
  };

  const getSnapshot = () => savedIds;
  const getServerSnapshot = () => savedIds;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
