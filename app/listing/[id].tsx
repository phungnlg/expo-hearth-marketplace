import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, HearthButton, HeroSwatch, Icon, Monogram, RatingChip, SoftCard, VerifiedPill } from '../../components/ui';
import { CATEGORIES, Review, SessionOption, byId } from '../../src/data';
import { formatPrice, selectedSessionFor, useStore } from '../../src/store';
import { HC, alpha } from '../../src/theme';

export default function ListingDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const l = byId(id);
  const store = useStore();
  const selected = selectedSessionFor(store, l);
  const saved = store.saved.has(l.id);
  const icon = (CATEGORIES.find((c) => c.key === l.category)?.icon ?? 'spa') as any;

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <View style={{ flexDirection: 'row', alignItems: 'center', height: 52, paddingHorizontal: 16 }}>
        <Pressable onPress={() => router.back()} hitSlop={10}><Icon name="arrow-back" size={24} color={HC.ink} /></Pressable>
        <Display size={18} style={{ flex: 1, marginLeft: 12 }}>{l.pro}</Display>
        <Pressable onPress={() => store.toggleSaved(l.id)} hitSlop={10}>
          <Icon name={saved ? 'favorite' : 'favorite-border'} size={24} color={saved ? HC.terracotta : HC.ink} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <HeroSwatch accent={l.accent} icon={icon} height={180} radius={20} />
        <Body size={13} weight="600" color={HC.terracotta} style={{ marginTop: 16 }}>
          {CATEGORIES.find((c) => c.key === l.category)?.label} - {l.title.split(' & ')[0]}
        </Body>
        <Display size={26} bold style={{ marginTop: 6 }}>{l.title}</Display>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
          <RatingChip rating={l.rating} trailing={`${l.reviewCount} reviews`} />
          <Body size={13} color={HC.muted} style={{ marginLeft: 8, flex: 1 }} numberOfLines={1}>- {l.area}</Body>
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
          <VerifiedPill label="ID verified" />
          {l.backgroundChecked ? <VerifiedPill label="Background check" icon="shield" color={HC.forest} /> : null}
          <VerifiedPill label={`${l.yearsExp} yrs experience`} icon="workspace-premium" color={HC.gold} />
        </View>

        <View style={{ flexDirection: 'row', marginTop: 18, backgroundColor: HC.surfaceWarm, borderRadius: 18, paddingVertical: 16 }}>
          <Stat value={l.rating.toFixed(2)} label="Rating" />
          <Divider />
          <Stat value={`${(l.sessionsDone / 1000).toFixed(1)}k`} label="Sessions" />
          <Divider />
          <Stat value="~1h" label="Replies" />
        </View>

        <Display size={19} style={{ marginTop: 22 }}>About {l.pro.split(' ')[0]}</Display>
        <Body size={14.5} color={HC.inkSoft} style={{ marginTop: 8, lineHeight: 22 }}>{l.about}</Body>

        <Display size={19} style={{ marginTop: 22 }}>What&apos;s included</Display>
        <View style={{ marginTop: 10 }}>
          {l.included.map((s) => (
            <View key={s} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Icon name="check-circle-outline" size={18} color={HC.sage} />
              <Body size={14.5} style={{ marginLeft: 10, flex: 1 }}>{s}</Body>
            </View>
          ))}
        </View>

        <Display size={19} style={{ marginTop: 22, marginBottom: 12 }}>Choose your session</Display>
        {l.sessions.map((s) => (
          <SessionTile key={s.id} option={s} selected={selected.id === s.id} price={formatPrice(store.currency, s.priceUsd)} onPress={() => store.selectSession(l.id, s.id)} />
        ))}

        <Display size={19} style={{ marginTop: 22, marginBottom: 12 }}>Reviews</Display>
        {l.reviews.map((r, i) => <ReviewTile key={i} review={r} />)}

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
          <Pressable onPress={() => router.push(`/conversation?id=${l.id}`)} style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: HC.surfaceWarm, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="chat-bubble-outline" size={22} color={HC.ink} />
          </Pressable>
          <HearthButton label={`Check availability - ${formatPrice(store.currency, selected.priceUsd)}`} onPress={() => router.push(`/booking/${l.id}`)} style={{ flex: 1, marginLeft: 12 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const Stat = ({ value, label }: { value: string; label: string }) => (
  <View style={{ flex: 1, alignItems: 'center' }}>
    <Display size={20}>{value}</Display>
    <Body size={12} color={HC.muted} style={{ marginTop: 2 }}>{label}</Body>
  </View>
);
const Divider = () => <View style={{ width: 1, height: 34, backgroundColor: HC.hairline, alignSelf: 'center' }} />;

function SessionTile({ option, selected, price, onPress }: { option: SessionOption; selected: boolean; price: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{
      flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 15, marginBottom: 10, borderRadius: 16,
      backgroundColor: selected ? alpha(HC.terracotta, 0.08) : HC.card, borderWidth: selected ? 1.6 : 1, borderColor: selected ? HC.terracotta : HC.hairline,
    }}>
      <Icon name={selected ? 'radio-button-checked' : 'radio-button-unchecked'} size={22} color={selected ? HC.terracotta : HC.mutedLight} />
      <View style={{ flex: 1, marginLeft: 14 }}>
        <Body size={15} weight="700">{option.minutes} min - {option.name}</Body>
        {option.note ? <Body size={12.5} color={HC.muted}>{option.note}</Body> : null}
      </View>
      <Display size={18}>{price}</Display>
    </Pressable>
  );
}

function ReviewTile({ review }: { review: Review }) {
  return (
    <SoftCard style={{ marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Monogram initials={review.author.split(' ').map((w) => w[0]).join('')} size={36} color={HC.sage} />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Body size={14} weight="700">{review.author}</Body>
          <Body size={12} color={HC.muted}>{review.role}</Body>
        </View>
        <View style={{ flexDirection: 'row' }}>
          {Array.from({ length: review.stars }).map((_, i) => <Icon key={i} name="star" size={15} color={HC.gold} />)}
        </View>
      </View>
      <Body size={13.5} color={HC.inkSoft} style={{ marginTop: 10, lineHeight: 20 }}>{review.text}</Body>
    </SoftCard>
  );
}
