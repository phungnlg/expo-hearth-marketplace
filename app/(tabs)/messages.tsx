import { useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, Icon, Monogram, SoftCard } from '../../components/ui';
import { THREADS, byId } from '../../src/data';
import { HC } from '../../src/theme';

export default function Messages() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <Display size={26} bold>Messages</Display>
        <View style={{ height: 16 }} />
        {THREADS.map((t) => {
          const l = byId(t.id);
          return (
            <SoftCard key={t.id} onPress={() => router.push(`/conversation?id=${t.id}`)} style={{ marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Monogram initials={l.initials} color={l.accent} size={50} />
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Body size={15} weight="700">{l.pro}</Body>
                    <Icon name="verified" size={14} color={HC.sage} style={{ marginLeft: 6 }} />
                    <View style={{ flex: 1 }} />
                    <Body size={12} color={HC.mutedLight}>{t.time}</Body>
                  </View>
                  <Body size={13.5} numberOfLines={1} weight={t.unread ? '600' : '400'} color={t.unread ? HC.ink : HC.muted} style={{ marginTop: 3 }}>
                    {t.preview}
                  </Body>
                </View>
                {t.unread ? <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: HC.terracotta, marginLeft: 8 }} /> : null}
              </View>
            </SoftCard>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
