import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, HearthButton, Icon, Monogram } from '../../components/ui';
import { TIME_SLOTS, byId } from '../../src/data';
import { selectedSessionFor, useStore } from '../../src/store';
import { HC, alpha } from '../../src/theme';

const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function Booking() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const l = byId(id);
  const store = useStore();
  const session = selectedSessionFor(store, l);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <Header title="Book a session" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Monogram initials={l.initials} color={l.accent} size={46} />
          <View style={{ marginLeft: 12 }}>
            <Body size={15.5} weight="700">{l.pro}</Body>
            <Body size={13} color={HC.muted}>{session.minutes} min - {session.name}</Body>
          </View>
        </View>

        <Display size={18} style={{ marginTop: 20 }}>June 2026</Display>
        <View style={{ marginTop: 12, padding: 14, backgroundColor: HC.card, borderRadius: 20, borderWidth: 1, borderColor: HC.hairline }}>
          <View style={{ flexDirection: 'row' }}>
            {DOW.map((d, i) => <View key={i} style={{ flex: 1, alignItems: 'center' }}><Body size={12} weight="600" color={HC.muted}>{d}</Body></View>)}
          </View>
          <Calendar />
        </View>

        <Display size={18} style={{ marginTop: 22 }}>Thursday, June 18</Display>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
          {TIME_SLOTS.map((slot) => {
            const sel = store.bookingSlot === slot;
            return (
              <Pressable key={slot} onPress={() => store.setSlot(slot)} style={{ paddingHorizontal: 18, paddingVertical: 12, borderRadius: 40, backgroundColor: sel ? HC.terracotta : HC.card, borderWidth: 1, borderColor: sel ? HC.terracotta : HC.hairline }}>
                <Body size={14} weight="600" color={sel ? '#fff' : HC.ink}>{slot}</Body>
              </Pressable>
            );
          })}
        </View>

        <Display size={18} style={{ marginTop: 24 }}>Where</Display>
        <Where icon="home" title="At my place" subtitle="24 Elsie St" selected={store.atMyPlace} onPress={() => store.setAtMyPlace(true)} />
        <Where icon="storefront" title={`${l.pro.split(' ')[0]}'s studio`} subtitle={l.area} selected={!store.atMyPlace} onPress={() => store.setAtMyPlace(false)} />

        <HearthButton label="Continue to payment" onPress={() => router.push(`/payment/${l.id}`)} style={{ marginTop: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Calendar() {
  const offset = 1; // June 2026 starts Monday
  const cells = Array.from({ length: 30 + offset }, (_, i) => (i < offset ? null : i - offset + 1));
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
      {cells.map((day, i) => {
        const sel = day === 18;
        const past = day !== null && day < 18;
        return (
          <View key={i} style={{ width: `${100 / 7}%`, alignItems: 'center', paddingVertical: 4 }}>
            <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: sel ? HC.terracotta : 'transparent' }}>
              {day ? <Body size={13.5} weight={sel ? '700' : '500'} color={sel ? '#fff' : past ? HC.mutedLight : HC.ink}>{day}</Body> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Where({ icon, title, subtitle, selected, onPress }: { icon: any; title: string; subtitle: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{
      flexDirection: 'row', alignItems: 'center', padding: 15, marginTop: 10, borderRadius: 16,
      backgroundColor: selected ? alpha(HC.terracotta, 0.08) : HC.card, borderWidth: selected ? 1.6 : 1, borderColor: selected ? HC.terracotta : HC.hairline,
    }}>
      <Icon name={icon} size={22} color={selected ? HC.terracotta : HC.inkSoft} />
      <View style={{ flex: 1, marginLeft: 14 }}>
        <Body size={15} weight="700">{title}</Body>
        <Body size={12.5} color={HC.muted}>{subtitle}</Body>
      </View>
      {selected ? <Icon name="check-circle" size={22} color={HC.terracotta} /> : null}
    </Pressable>
  );
}

export function Header({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', height: 52, paddingHorizontal: 16 }}>
      <Pressable onPress={onBack} hitSlop={10}><Icon name="arrow-back" size={24} color={HC.ink} /></Pressable>
      <Display size={18} style={{ marginLeft: 12 }}>{title}</Display>
    </View>
  );
}
