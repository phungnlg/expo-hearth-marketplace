import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, Icon } from '../components/ui';
import { CURRENCIES } from '../src/data';
import { useStore } from '../src/store';
import { HC } from '../src/theme';

export default function CurrencyModal() {
  const router = useRouter();
  const { currency, setCurrency } = useStore();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: HC.bg }} edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: 20, paddingTop: 18 }}>
        <Display size={19}>Display currency</Display>
        <Body size={13} color={HC.muted} style={{ marginTop: 4 }}>Prices update across the whole app</Body>
        <View style={{ height: 14 }} />
        {CURRENCIES.map((c) => {
          const sel = currency.code === c.code;
          return (
            <Pressable
              key={c.code}
              onPress={() => { setCurrency(c); router.back(); }}
              style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14 }}
            >
              <Display size={18} color={HC.terracotta} style={{ width: 36 }}>{c.symbol}</Display>
              <Body size={15} weight="600" style={{ flex: 1 }}>{c.code}</Body>
              <Icon name={sel ? 'check-circle' : 'radio-button-unchecked'} size={22} color={sel ? HC.terracotta : HC.hairline} />
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
