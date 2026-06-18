import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, HearthButton, Icon, Monogram, SoftCard } from '../../components/ui';
import { byId } from '../../src/data';
import { formatPrice, selectedSessionFor, useStore } from '../../src/store';
import { HC, alpha } from '../../src/theme';
import { Header } from '../booking/[id]';

const SERVICE_FEE = 7;

export default function Payment() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const l = byId(id);
  const store = useStore();
  const session = selectedSessionFor(store, l);
  const total = session.priceUsd + SERVICE_FEE;
  const [done, setDone] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <Header title="Confirm & pay" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <SoftCard>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Monogram initials={l.initials} color={l.accent} size={50} />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Body size={15.5} weight="700">{l.pro}</Body>
              <Body size={13} color={HC.muted}>{l.title.split(' & ')[0]} - {session.minutes} min</Body>
              <Body size={13} weight="600" color={HC.terracotta} style={{ marginTop: 4 }}>Thu, June 18 - {store.bookingSlot}</Body>
            </View>
          </View>
        </SoftCard>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
          <Icon name="location-on" size={18} color={HC.muted} />
          <Body size={13.5} color={HC.inkSoft} style={{ marginLeft: 8 }}>
            {store.atMyPlace ? 'At my place - 24 Elsie St' : `${l.pro.split(' ')[0]}'s studio`}
          </Body>
        </View>

        <Display size={18} style={{ marginTop: 22, marginBottom: 12 }}>Price details</Display>
        <Line label={`${session.minutes} min session`} value={formatPrice(store.currency, session.priceUsd, true)} />
        <Line label="Service fee" value={formatPrice(store.currency, SERVICE_FEE, true)} />
        <Line label="Travel to you" value="Free" muted />
        <View style={{ height: 1, backgroundColor: HC.hairline, marginVertical: 14 }} />
        <Line label="Total" value={formatPrice(store.currency, total, true)} bold />

        <Display size={18} style={{ marginTop: 22, marginBottom: 12 }}>Payment</Display>
        <SoftCard>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ padding: 8, borderRadius: 8, backgroundColor: HC.surfaceWarm }}>
              <Icon name="credit-card" size={20} color={HC.inkSoft} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Body size={14.5} weight="700">Mastercard ···· 4242</Body>
              <Body size={12.5} color={HC.muted}>Default</Body>
            </View>
            <Body size={13.5} weight="600" color={HC.terracotta}>Change</Body>
          </View>
        </SoftCard>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 14 }}>
          <Icon name="lock" size={15} color={HC.sage} />
          <Body size={12.5} color={HC.muted} style={{ marginLeft: 8, flex: 1 }}>
            Payment is held securely and released to the pro after your session.
          </Body>
        </View>

        <HearthButton label={`Pay ${formatPrice(store.currency, total)} with Face ID`} icon="face" onPress={() => setDone(true)} style={{ marginTop: 18 }} />
      </ScrollView>

      <Modal visible={done} transparent animationType="slide" onRequestClose={() => setDone(false)}>
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: alpha('#000000', 0.35) }}>
          <View style={{ backgroundColor: HC.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 24, paddingTop: 28, paddingBottom: 36, alignItems: 'center' }}>
            <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: alpha(HC.sage, 0.16), alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={38} color={HC.sage} />
            </View>
            <Display size={24} bold style={{ marginTop: 18 }}>Booking confirmed</Display>
            <Body size={14.5} color={HC.muted} style={{ marginTop: 8, textAlign: 'center' }}>{l.pro} - Thu, June 18 at {store.bookingSlot}</Body>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 40, backgroundColor: HC.goldTint }}>
              <Icon name="notifications-active" size={15} color={HC.gold} />
              <Body size={12.5} weight="600" color={HC.terracottaDeep} style={{ marginLeft: 6 }}>Push reminder set for 1h before</Body>
            </View>
            <HearthButton label="Done" onPress={() => { setDone(false); router.dismissAll(); router.replace('/(tabs)'); }} style={{ marginTop: 22, alignSelf: 'stretch' }} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function Line({ label, value, bold, muted }: { label: string; value: string; bold?: boolean; muted?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 }}>
      {bold ? <Display size={18}>{label}</Display> : <Body size={14.5} color={muted ? HC.muted : HC.inkSoft}>{label}</Body>}
      {bold ? <Display size={18} color={HC.terracotta}>{value}</Display> : <Body size={14.5} weight="600" color={muted ? HC.sage : HC.ink}>{value}</Body>}
    </View>
  );
}
