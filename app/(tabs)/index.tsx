import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FeaturedCard, ListingRow } from '../../components/listing-card';
import { Body, Display, Icon, Monogram, SectionHeader } from '../../components/ui';
import { CATEGORIES, MEMBER, byId } from '../../src/data';
import { useStore } from '../../src/store';
import { HC } from '../../src/theme';

export default function Discover() {
  const router = useRouter();
  const currency = useStore((s) => s.currency);
  const featured = byId('maya');
  const topRated = [byId('daniel'), byId('priya'), byId('aria')];

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <Body size={14} color={HC.muted}>Good morning</Body>
            <Display size={26} bold>{MEMBER.name}</Display>
          </View>
          <Pressable
            onPress={() => router.push('/currency')}
            style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 40, backgroundColor: HC.surfaceWarm }}
          >
            <Icon name="public" size={15} color={HC.inkSoft} />
            <Body size={13} weight="700" style={{ marginLeft: 6 }}>{currency.code}</Body>
            <Icon name="expand-more" size={16} color={HC.inkSoft} />
          </Pressable>
          <Monogram initials={MEMBER.initials} color={HC.terracotta} size={44} />
        </View>

        <Pressable
          onPress={() => router.push('/(tabs)/search')}
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 18, paddingHorizontal: 16, paddingVertical: 15, backgroundColor: HC.card, borderRadius: 16, borderWidth: 1, borderColor: HC.hairline }}
        >
          <Icon name="search" size={21} color={HC.muted} />
          <Body size={15} color={HC.mutedLight} style={{ marginLeft: 10 }}>Find a massage, tutor, stylist...</Body>
        </Pressable>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 20 }} contentContainerStyle={{ gap: 12 }}>
          {CATEGORIES.map((c) => (
            <View key={c.key} style={{ alignItems: 'center' }}>
              <View style={{ width: 64, height: 64, borderRadius: 18, backgroundColor: HC.card, borderWidth: 1, borderColor: HC.hairline, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={c.icon as any} size={26} color={HC.terracotta} />
              </View>
              <Body size={12.5} weight="600" style={{ marginTop: 7 }}>{c.label}</Body>
            </View>
          ))}
        </ScrollView>

        <View style={{ marginTop: 24 }}>
          <SectionHeader title="Featured this week" action="See all" />
        </View>
        <View style={{ marginTop: 12 }}>
          <FeaturedCard listing={featured} />
        </View>

        <View style={{ marginTop: 24 }}>
          <SectionHeader title="Top rated near you" action="See all" />
        </View>
        <View style={{ marginTop: 12 }}>
          {topRated.map((l) => <ListingRow key={l.id} listing={l} />)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
