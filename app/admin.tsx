import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, Icon, SoftCard } from '../components/ui';
import { useStore } from '../src/store';
import { HC, alpha } from '../src/theme';

export default function Admin() {
  const router = useRouter();
  const { moderation, resolveModeration } = useStore();

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <View style={{ flexDirection: 'row', alignItems: 'center', height: 52, paddingHorizontal: 16 }}>
        <Pressable onPress={() => router.back()} hitSlop={10}><Icon name="arrow-back" size={24} color={HC.ink} /></Pressable>
        <Display size={18} style={{ marginLeft: 12 }}>Admin & moderation</Display>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <Display size={18}>Marketplace health</Display>
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          <Kpi value="1,284" label="Active pros" color={HC.sage} icon="workspace-premium" />
          <Kpi value="312" label="Bookings today" color={HC.terracotta} icon="event-available" />
        </View>
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          <Kpi value="98.2%" label="ID-verified" color={HC.forest} icon="verified-user" />
          <Kpi value={`${moderation.length}`} label="Open reports" color={HC.gold} icon="flag" />
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 24 }}>
          <Display size={18}>Moderation queue</Display>
          <View style={{ marginLeft: 8, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 40, backgroundColor: HC.terracotta }}>
            <Body size={12} weight="700" color="#fff">{moderation.length}</Body>
          </View>
        </View>

        <View style={{ height: 12 }} />
        {moderation.length === 0 ? (
          <SoftCard>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="check-circle-outline" size={22} color={HC.sage} />
              <Body size={14.5} weight="600" style={{ marginLeft: 12 }}>Queue clear - nothing to review.</Body>
            </View>
          </SoftCard>
        ) : (
          moderation.map((m) => (
            <SoftCard key={m.id} style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ paddingHorizontal: 9, paddingVertical: 4, borderRadius: 40, backgroundColor: HC.goldTint }}>
                  <Body size={11.5} weight="700" color={HC.terracottaDeep}>{m.kind}</Body>
                </View>
                <View style={{ flex: 1 }} />
                <Body size={12} color={HC.mutedLight}>by {m.reporter}</Body>
              </View>
              <Body size={15} weight="700" style={{ marginTop: 10 }}>{m.subject}</Body>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3 }}>
                <Icon name="report-problem" size={14} color={HC.muted} />
                <Body size={13} color={HC.muted} style={{ marginLeft: 6, flex: 1 }}>{m.reason}</Body>
              </View>
              <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
                <Action label="Dismiss" bg={HC.surfaceWarm} fg={HC.ink} onPress={() => resolveModeration(m.id)} />
                <Action label="Suspend" bg={HC.terracotta} fg="#fff" onPress={() => resolveModeration(m.id)} />
              </View>
            </SoftCard>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Kpi({ value, label, color, icon }: { value: string; label: string; color: string; icon: any }) {
  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: HC.card, borderRadius: 18, borderWidth: 1, borderColor: HC.hairline }}>
      <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: alpha(color, 0.14), alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={18} color={color} />
      </View>
      <Display size={24} bold style={{ marginTop: 12 }}>{value}</Display>
      <Body size={12.5} color={HC.muted}>{label}</Body>
    </View>
  );
}

function Action({ label, bg, fg, onPress }: { label: string; bg: string; fg: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1, height: 44, borderRadius: 12, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Body size={14} weight="700" color={fg}>{label}</Body>
    </Pressable>
  );
}
