import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, HearthButton } from '../components/ui';
import { CATEGORIES, Category } from '../src/data';
import { formatPrice, searchResults, useStore } from '../src/store';
import { HC, alpha } from '../src/theme';

export default function Filters() {
  const router = useRouter();
  const { filters, currency, setFilters, resetFilters } = useStore();
  const count = searchResults(filters).length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: HC.bg }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Display size={22} style={{ flex: 1 }}>Filters</Display>
          <Pressable onPress={resetFilters}><Body size={14} weight="600" color={HC.terracotta}>Reset</Body></Pressable>
        </View>

        <Label text="Category" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {CATEGORIES.map((c) => (
            <Choice key={c.key} label={c.label} selected={filters.category === c.key}
              onPress={() => setFilters({ category: filters.category === c.key ? null : (c.key as Category) })} />
          ))}
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 22 }}>
          <Body size={15} weight="700" style={{ flex: 1 }}>Price per session</Body>
          <Body size={13.5} weight="600" color={HC.muted}>
            {filters.maxPriceUsd >= 80 ? `${formatPrice(currency, 0)} - Any` : `${formatPrice(currency, 0)} - ${formatPrice(currency, filters.maxPriceUsd)}`}
          </Body>
        </View>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
          {[40, 60, 80, 999].map((p) => (
            <Choice key={p} label={p >= 999 ? 'Any' : formatPrice(currency, p)} selected={filters.maxPriceUsd === p} fill
              onPress={() => setFilters({ maxPriceUsd: p })} />
          ))}
        </View>

        <Label text="Distance" />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[1, 5, 25].map((d) => (
            <Choice key={d} label={d >= 25 ? 'Any' : `${d} mi`} selected={filters.radiusMi === d} fill
              onPress={() => setFilters({ radiusMi: d })} />
          ))}
        </View>

        <View style={{ height: 18 }} />
        <Toggle title="Verified pros only" subtitle="ID-checked & background screened" value={filters.verifiedOnly} onChange={(v) => setFilters({ verifiedOnly: v })} />
        <Toggle title="Instant book" subtitle="No request needed" value={filters.instantOnly} onChange={(v) => setFilters({ instantOnly: v })} />

        <HearthButton label={`Show ${count} results`} onPress={() => router.back()} style={{ marginTop: 18 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const Label = ({ text }: { text: string }) => (
  <Body size={15} weight="700" style={{ marginTop: 18, marginBottom: 10 }}>{text}</Body>
);

function Choice({ label, selected, onPress, fill }: { label: string; selected: boolean; onPress: () => void; fill?: boolean }) {
  return (
    <Pressable onPress={onPress} style={{
      flex: fill ? 1 : undefined, alignItems: 'center', paddingHorizontal: 16, paddingVertical: 11, borderRadius: 40,
      backgroundColor: selected ? HC.terracotta : HC.card, borderWidth: 1, borderColor: selected ? HC.terracotta : HC.hairline,
    }}>
      <Body size={13.5} weight="600" color={selected ? '#fff' : HC.ink}>{label}</Body>
    </Pressable>
  );
}

function Toggle({ title, subtitle, value, onChange }: { title: string; subtitle: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6 }}>
      <View style={{ flex: 1 }}>
        <Body size={15} weight="600">{title}</Body>
        <Body size={12.5} color={HC.muted}>{subtitle}</Body>
      </View>
      <Switch value={value} onValueChange={onChange} trackColor={{ true: HC.sage, false: HC.hairline }} thumbColor="#fff" ios_backgroundColor={alpha(HC.hairline, 1)} />
    </View>
  );
}
