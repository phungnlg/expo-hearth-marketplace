import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, HearthButton } from '../components/ui';
import { HC } from '../src/theme';

export default function Welcome() {
  const router = useRouter();
  const go = () => router.push('/verify');

  return (
    <LinearGradient colors={[HC.surfaceSand, HC.bg]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1, paddingHorizontal: 24, paddingBottom: 28 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: HC.terracotta, alignItems: 'center', justifyContent: 'center' }}>
              <MaterialIcons name="local-fire-department" size={24} color="#fff" />
            </View>
            <Display size={24} style={{ marginLeft: 12 }}>Hearth</Display>
          </View>

          <View style={{ flex: 1 }} />

          <Display size={44} bold style={{ lineHeight: 46 }}>Book trusted{'\n'}pros near you.</Display>
          <Body size={16.5} color={HC.inkSoft} style={{ marginTop: 16, lineHeight: 24 }}>
            Massage, lessons, beauty and home services - from members who are verified before anyone books.
          </Body>

          <View style={{ flex: 1 }} />

          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
            <MaterialIcons name="verified-user" size={20} color={HC.sage} />
            <Body size={14} weight="600" color={HC.sage} style={{ marginLeft: 10, flex: 1 }}>
              Every member is ID-verified before booking
            </Body>
          </View>

          <HearthButton label="Continue with Apple" icon="apple" onPress={go} />
          <HearthButton label="Continue with email" filled={false} onPress={go} style={{ marginTop: 12 }} />
          <Body size={12} color={HC.mutedLight} style={{ textAlign: 'center', marginTop: 16 }}>
            By continuing you agree to our Terms & Privacy Policy
          </Body>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
