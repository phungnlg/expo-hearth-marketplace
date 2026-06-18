import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, HearthButton, Icon, Monogram, SoftCard } from '../../components/ui';
import { byId } from '../../src/data';
import { formatPrice, useStore } from '../../src/store';
import { HC, alpha } from '../../src/theme';

export default function Bookings() {
  const router = useRouter();
  const currency = useStore((s) => s.currency);
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <Display size={26} bold>Your bookings</Display>
        <View style={{ flexDirection: 'row', backgroundColor: HC.surfaceWarm, borderRadius: 14, padding: 4, marginTop: 16 }}>
          {(['upcoming', 'past'] as const).map((t) => {
            const sel = tab === t;
            return (
              <Pressable key={t} onPress={() => setTab(t)} style={{ flex: 1, alignItems: 'center', paddingVertical: 11, borderRadius: 12, backgroundColor: sel ? HC.card : 'transparent', borderWidth: sel ? 1 : 0, borderColor: HC.hairline }}>
                <Body size={14} weight="600" color={sel ? HC.ink : HC.muted}>{t === 'upcoming' ? 'Upcoming' : 'Past'}</Body>
              </Pressable>
            );
          })}
        </View>

        <View style={{ height: 16 }} />
        {tab === 'upcoming' ? (
          <>
            <Card listingId="maya" session="60 min - Full body massage" when="Thu, June 18 - 11:30 AM" status="Confirmed" color={HC.sage} paid={formatPrice(currency, 97, true)} onPress={() => router.push('/listing/maya')} />
            <Card listingId="daniel" session="45 min - Guitar lesson" when="Sat, June 20 - 2:00 PM" status="Pending pro" color={HC.gold} paid={formatPrice(currency, 45, true)} onPress={() => router.push('/listing/daniel')} />
          </>
        ) : (
          <Card listingId="priya" session="120 min - Cut & colour" when="Fri, May 30 - 1:00 PM" status="Completed" color={HC.muted} paid={formatPrice(currency, 127, true)} review onPress={() => router.push('/listing/priya')} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Card({ listingId, session, when, status, color, paid, review, onPress }: {
  listingId: string; session: string; when: string; status: string; color: string; paid: string; review?: boolean; onPress: () => void;
}) {
  const l = byId(listingId);
  return (
    <SoftCard onPress={onPress} style={{ marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Monogram initials={l.initials} color={l.accent} size={48} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Body size={15.5} weight="700">{l.pro}</Body>
          <Body size={13} color={HC.muted}>{session}</Body>
        </View>
        <View style={{ paddingHorizontal: 10, paddingVertical: 5, borderRadius: 40, backgroundColor: alpha(color, 0.14) }}>
          <Body size={12} weight="700" color={color}>{status}</Body>
        </View>
      </View>
      <View style={{ height: 1, backgroundColor: HC.hairline, marginVertical: 14 }} />
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Icon name="event" size={16} color={HC.muted} />
        <Body size={13.5} weight="600" style={{ marginLeft: 8 }}>{when}</Body>
        <View style={{ flex: 1 }} />
        <Body size={13.5} weight="700">{paid}</Body>
      </View>
      {review ? <HearthButton label="Leave a review" filled={false} icon="star-outline" onPress={() => {}} style={{ height: 42, marginTop: 12 }} /> : null}
    </SoftCard>
  );
}
