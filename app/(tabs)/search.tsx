import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ListingRow } from '../../components/listing-card';
import { Body, Display, HearthButton, Icon } from '../../components/ui';
import { activeFilterCount, formatPrice, searchResults, useStore } from '../../src/store';
import { HC } from '../../src/theme';

export default function Search() {
  const router = useRouter();
  const { filters, currency, setFilters, resetFilters } = useStore();
  const results = searchResults(filters);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13, backgroundColor: HC.card, borderRadius: 16, borderWidth: 1, borderColor: HC.hairline }}>
          <Icon name="search" size={20} color={HC.muted} />
          <Body size={15} weight="600" style={{ flex: 1, marginLeft: 10 }}>Yoga near me</Body>
          <Body size={14} color={HC.terracotta}>Cancel</Body>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 14 }} contentContainerStyle={{ gap: 8 }}>
          <Chip label={`Filters - ${activeFilterCount(filters)}`} icon="tune" active onPress={() => router.push('/filters')} />
          <Chip label={`Under ${formatPrice(currency, 80)}`} active={filters.maxPriceUsd < 80} onPress={() => setFilters({ maxPriceUsd: filters.maxPriceUsd < 80 ? 999 : 80 })} />
          <Chip label="Today" active={false} onPress={() => {}} />
          <Chip label="Verified" active={filters.verifiedOnly} onPress={() => setFilters({ verifiedOnly: !filters.verifiedOnly })} />
        </ScrollView>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 16 }}>
          <Display size={20}>{results.length} </Display>
          <Body size={15} color={HC.muted}>sessions near you</Body>
          <View style={{ flex: 1 }} />
          <Body size={13.5} weight="600" color={HC.terracotta}>Top rated</Body>
          <Icon name="expand-more" size={18} color={HC.terracotta} />
        </View>
      </View>

      {results.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 }}>
          <Icon name="travel-explore" size={48} color={HC.mutedLight} />
          <Display size={18} style={{ marginTop: 12, textAlign: 'center' }}>No pros match those filters</Display>
          <Body size={14} color={HC.muted} style={{ marginTop: 6, textAlign: 'center' }}>Try widening your distance or price.</Body>
          <HearthButton label="Reset filters" filled={false} onPress={resetFilters} style={{ width: 180, marginTop: 16 }} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
          {results.map((l) => <ListingRow key={l.id} listing={l} />)}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

function Chip({ label, icon, active, onPress }: { label: string; icon?: any; active: boolean; onPress: () => void }) {
  const fg = active ? '#fff' : HC.ink;
  return (
    <Pressable onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', height: 38, paddingHorizontal: 14, borderRadius: 40, backgroundColor: active ? HC.ink : HC.card, borderWidth: 1, borderColor: active ? HC.ink : HC.hairline }}>
      {icon ? <Icon name={icon} size={15} color={fg} style={{ marginRight: 6 }} /> : null}
      <Body size={13.5} weight="600" color={fg}>{label}</Body>
    </Pressable>
  );
}
