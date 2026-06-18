import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { Fonts, HC, alpha } from '../src/theme';

type IconName = React.ComponentProps<typeof MaterialIcons>['name'];

export function Display({ size = 22, color = HC.ink, bold = false, style, children }: {
  size?: number; color?: string; bold?: boolean; style?: StyleProp<TextStyle>; children: React.ReactNode;
}) {
  return (
    <Text style={[{ fontFamily: bold ? Fonts.displayBold : Fonts.display, fontSize: size, color, letterSpacing: -0.4 }, style]}>
      {children}
    </Text>
  );
}

export function Body({ size = 14, color = HC.ink, weight = '400', style, children, numberOfLines }: {
  size?: number; color?: string; weight?: '400' | '500' | '600' | '700'; style?: StyleProp<TextStyle>;
  children: React.ReactNode; numberOfLines?: number;
}) {
  const fam = weight === '700' ? Fonts.bodyBold : weight === '600' ? Fonts.bodySemi : weight === '500' ? Fonts.bodyMedium : Fonts.body;
  return (
    <Text numberOfLines={numberOfLines} style={[{ fontFamily: fam, fontSize: size, color, lineHeight: size * 1.35 }, style]}>
      {children}
    </Text>
  );
}

export function Monogram({ initials, size = 48, color = HC.sage }: { initials: string; size?: number; color?: string }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: alpha(color, 0.16), alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: Fonts.display, fontSize: size * 0.34, color }}>{initials}</Text>
    </View>
  );
}

export function HeroSwatch({ accent, icon, height = 180, radius = 20 }: { accent: string; icon: IconName; height?: number; radius?: number }) {
  return (
    <View style={{ height, borderRadius: radius, backgroundColor: accent, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: alpha(HC.surfaceSand, 0.35) }]} />
      <MaterialIcons name={icon} size={height * 0.32} color={alpha('#FFFFFF', 0.92)} />
    </View>
  );
}

export function VerifiedPill({ label = 'ID verified', icon = 'verified-user', color = HC.sage }: { label?: string; icon?: IconName; color?: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 40, backgroundColor: alpha(color, 0.14) }}>
      <MaterialIcons name={icon} size={14} color={color} />
      <Body size={12.5} weight="600" color={color} style={{ marginLeft: 5 }}>{label}</Body>
    </View>
  );
}

export function RatingChip({ rating, trailing }: { rating: number; trailing?: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <MaterialIcons name="star" size={17} color={HC.gold} />
      <Body size={13.5} weight="700" style={{ marginLeft: 3 }}>{rating.toFixed(2)}</Body>
      {trailing ? <Body size={13} color={HC.muted} style={{ marginLeft: 4 }}>{trailing}</Body> : null}
    </View>
  );
}

export function HearthButton({ label, onPress, icon, filled = true, busy = false, style }: {
  label: string; onPress?: () => void; icon?: IconName; filled?: boolean; busy?: boolean; style?: StyleProp<ViewStyle>;
}) {
  const fg = filled ? '#FFFFFF' : HC.ink;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{
      height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', flexDirection: 'row',
      backgroundColor: filled ? HC.terracotta : HC.surfaceWarm, opacity: pressed ? 0.9 : 1,
    }, style]}>
      {busy ? <ActivityIndicator color={fg} /> : (
        <>
          {icon ? <MaterialIcons name={icon} size={19} color={fg} style={{ marginRight: 8 }} /> : null}
          <Body size={16} weight="700" color={fg}>{label}</Body>
        </>
      )}
    </Pressable>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Display size={20}>{title}</Display>
      {action ? (
        <Pressable onPress={onAction}><Body size={14} weight="600" color={HC.terracotta}>{action}</Body></Pressable>
      ) : null}
    </View>
  );
}

export function SoftCard({ children, onPress, style, padding = 16 }: {
  children: React.ReactNode; onPress?: () => void; style?: StyleProp<ViewStyle>; padding?: number;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{
      backgroundColor: HC.card, borderRadius: 20, borderWidth: 1, borderColor: HC.hairline, padding,
      opacity: pressed && onPress ? 0.96 : 1,
    }, style]}>
      {children}
    </Pressable>
  );
}

export const Icon = MaterialIcons;
export type { IconName };
