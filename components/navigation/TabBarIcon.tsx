import { ColorValue } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type TabBarIconProps = {
  name: keyof typeof Ionicons.glyphMap;
  color: ColorValue;
  size?: number;
};

export function TabBarIcon({ name, color, size = 24 }: TabBarIconProps) {
  return (
    <Ionicons name={name} size={size} color={color} style={{ marginBottom: -2 }} />
  );
}
