import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, HearthButton, SoftCard, VerifiedPill } from '../components/ui';
import { MEMBER } from '../src/data';
import { HC, alpha } from '../src/theme';

export default function Verify() {
  const router = useRouter();
  const [idScanned, setIdScanned] = useState(false);
  const [selfieDone, setSelfieDone] = useState(false);
  const complete = idScanned && selfieDone;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, paddingHorizontal: 24, paddingBottom: 24 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', height: 52 }}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <MaterialIcons name="arrow-back" size={24} color={HC.ink} />
          </Pressable>
          <Display size={18} style={{ marginLeft: 12 }}>Identity verification</Display>
        </View>

        <View style={{ marginTop: 8, alignSelf: 'flex-start' }}>
          <VerifiedPill label="Secure & encrypted" icon="lock" color={HC.sage} />
        </View>
        <Display size={28} bold style={{ marginTop: 18 }}>Let&apos;s confirm it&apos;s really you</Display>

        <View style={{ height: 24 }} />
        <Step done icon="mark-email-read" title="Email confirmed" subtitle={MEMBER.email} trailing="Now" />
        <Step
          done={idScanned}
          icon="badge"
          title="Scan your photo ID"
          subtitle="Driver's licence or passport"
          cta="Scan ID"
          onPress={() => setIdScanned(true)}
        />
        <Step
          done={selfieDone}
          icon="face"
          title="Quick selfie match"
          subtitle="Confirms the ID is yours"
          cta="Take selfie"
          disabled={!idScanned}
          onPress={() => setSelfieDone(true)}
        />

        <View style={{ flex: 1 }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
          <MaterialIcons name="shield" size={16} color={HC.mutedLight} />
          <Body size={12.5} color={HC.muted} style={{ marginLeft: 8, flex: 1 }}>
            Your ID is encrypted end-to-end and never shown to other members.
          </Body>
        </View>
        <HearthButton
          label={complete ? 'Start exploring' : 'Complete verification'}
          icon={complete ? 'check-circle' : undefined}
          onPress={complete ? () => router.replace('/(tabs)') : undefined}
          style={!complete ? { opacity: 0.5 } : undefined}
        />
      </View>
    </SafeAreaView>
  );
}

function Step({ done, icon, title, subtitle, trailing, cta, onPress, disabled }: {
  done?: boolean; icon: any; title: string; subtitle: string; trailing?: string; cta?: string; onPress?: () => void; disabled?: boolean;
}) {
  return (
    <View style={{ opacity: disabled ? 0.45 : 1, marginBottom: 12 }}>
      <SoftCard onPress={disabled || done ? undefined : onPress}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: done ? alpha(HC.sage, 0.16) : HC.surfaceWarm, alignItems: 'center', justifyContent: 'center' }}>
            <MaterialIcons name={done ? 'check' : icon} size={22} color={done ? HC.sage : HC.inkSoft} />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Body size={15.5} weight="700">{title}</Body>
            <Body size={13} color={HC.muted} style={{ marginTop: 2 }}>{subtitle}</Body>
          </View>
          {done && trailing ? (
            <Body size={12.5} weight="600" color={HC.sage}>{trailing}</Body>
          ) : done ? (
            <MaterialIcons name="verified" size={22} color={HC.sage} />
          ) : cta ? (
            <View style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: 40, backgroundColor: HC.terracotta }}>
              <Body size={13} weight="700" color="#fff">{cta}</Body>
            </View>
          ) : null}
        </View>
      </SoftCard>
    </View>
  );
}
