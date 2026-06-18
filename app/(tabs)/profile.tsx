import { useRouter } from 'expo-router';
import { Fragment } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, Icon, Monogram, SoftCard, VerifiedPill } from '../../components/ui';
import { MEMBER } from '../../src/data';
import { useStore } from '../../src/store';
import { HC } from '../../src/theme';

export default function Profile() {
  const router = useRouter();
  const { saved, currency } = useStore();

  const rows: { icon: any; label: string; trailing?: string; trailingColor?: string; color?: string; onPress?: () => void }[] = [
    { icon: 'add-business', label: 'Become a pro - create a listing', color: HC.terracotta, onPress: () => router.push('/create-listing') },
    { icon: 'credit-card', label: 'Payment methods', trailing: 'Mastercard ···· 4242' },
    { icon: 'verified-user', label: 'Identity', trailing: 'Verified', trailingColor: HC.sage },
    { icon: 'public', label: 'Display currency', trailing: currency.code, onPress: () => router.push('/currency') },
    { icon: 'notifications-none', label: 'Notifications', trailing: 'On' },
    { icon: 'admin-panel-settings', label: 'Admin & moderation', onPress: () => router.push('/admin') },
  ];

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Monogram initials={MEMBER.initials} color={HC.terracotta} size={64} />
          <View style={{ flex: 1, marginLeft: 16 }}>
            <Display size={22} bold>{MEMBER.name}</Display>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
              <VerifiedPill label="Verified member" />
              <Body size={12.5} color={HC.muted} style={{ marginLeft: 8 }}>Since {MEMBER.since}</Body>
            </View>
          </View>
        </View>

        <SoftCard style={{ marginTop: 20 }}>
          <View style={{ flexDirection: 'row' }}>
            <Stat value="23" label="Bookings" />
            <Divider />
            <Stat value="4.9" label="As a client" />
            <Divider />
            <Stat value={`${saved.size}`} label="Saved pros" />
          </View>
        </SoftCard>

        <View style={{ marginTop: 22, backgroundColor: HC.card, borderRadius: 20, borderWidth: 1, borderColor: HC.hairline }}>
          {rows.map((r, i) => (
            <Fragment key={r.label}>
              <Pressable onPress={r.onPress} style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 15 }}>
                <Icon name={r.icon} size={21} color={r.color ?? HC.inkSoft} />
                <Body size={15} weight="600" color={r.color === HC.terracotta ? HC.terracotta : HC.ink} style={{ flex: 1, marginLeft: 14 }}>{r.label}</Body>
                {r.trailing ? <Body size={13.5} weight="600" color={r.trailingColor ?? HC.muted}>{r.trailing}</Body> : null}
                <Icon name="chevron-right" size={20} color={HC.mutedLight} style={{ marginLeft: 6 }} />
              </Pressable>
              {i < rows.length - 1 ? <View style={{ height: 1, marginLeft: 56, backgroundColor: HC.hairline }} /> : null}
            </Fragment>
          ))}
        </View>

        <Display size={18} style={{ marginTop: 22, marginBottom: 12 }}>What pros say about you</Display>
        <ProReview pro="Maya Rivera" role="Massage therapist" text="Always prepared and respectful of time. Great communication." />
        <ProReview pro="Daniel Kwon" role="Guitar teacher" text="Great energy in every lesson - a pleasure to teach." />
      </ScrollView>
    </SafeAreaView>
  );
}

const Stat = ({ value, label }: { value: string; label: string }) => (
  <View style={{ flex: 1, alignItems: 'center' }}>
    <Display size={22}>{value}</Display>
    <Body size={12} color={HC.muted} style={{ marginTop: 2 }}>{label}</Body>
  </View>
);
const Divider = () => <View style={{ width: 1, height: 34, backgroundColor: HC.hairline, alignSelf: 'center' }} />;

function ProReview({ pro, role, text }: { pro: string; role: string; text: string }) {
  return (
    <SoftCard style={{ marginBottom: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Monogram initials={pro.split(' ').map((w) => w[0]).join('')} size={34} color={HC.sage} />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Body size={14} weight="700">{pro}</Body>
          <Body size={12} color={HC.muted}>{role}</Body>
        </View>
        <View style={{ flexDirection: 'row' }}>
          {Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" size={14} color={HC.gold} />)}
        </View>
      </View>
      <Body size={13.5} color={HC.inkSoft} style={{ marginTop: 10, lineHeight: 20 }}>&quot;{text}&quot;</Body>
    </SoftCard>
  );
}
