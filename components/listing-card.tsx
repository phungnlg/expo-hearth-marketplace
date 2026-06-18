import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { CATEGORIES, Listing, fromPriceUsd } from '../src/data';
import { formatPrice, useStore } from '../src/store';
import { HC } from '../src/theme';
import { Body, Display, HearthButton, HeroSwatch, Icon, Monogram, RatingChip, SoftCard, VerifiedPill } from './ui';

const iconFor = (l: Listing) =>
  (CATEGORIES.find((c) => c.key === l.category)?.icon ?? 'spa') as any;

export function FeaturedCard({ listing }: { listing: Listing }) {
  const router = useRouter();
  const currency = useStore((s) => s.currency);
  const open = () => router.push(`/listing/${listing.id}`);
  return (
    <SoftCard padding={0} onPress={open}>
      <View>
        <HeroSwatch accent={listing.accent} icon={iconFor(listing)} height={168} radius={20} />
        <View style={{ position: 'absolute', top: 12, left: 12 }}>
          <VerifiedPill label="Verified pro" />
        </View>
      </View>
      <View style={{ padding: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Display size={18} style={{ flex: 1 }}>{listing.pro}</Display>
          <RatingChip rating={listing.rating} />
        </View>
        <Body size={13.5} color={HC.muted} style={{ marginTop: 4 }}>
          {listing.title} - {listing.distanceMi} mi
        </Body>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 14 }}>
          <Display size={20}>{formatPrice(currency, fromPriceUsd(listing))}</Display>
          <Body size={13} color={HC.muted} style={{ marginLeft: 4 }}>/ {listing.sessions[0].minutes} min</Body>
          <View style={{ flex: 1 }} />
          <HearthButton label="Book" onPress={open} style={{ width: 110, height: 44 }} />
        </View>
      </View>
    </SoftCard>
  );
}

export function ListingRow({ listing }: { listing: Listing }) {
  const router = useRouter();
  const currency = useStore((s) => s.currency);
  return (
    <SoftCard onPress={() => router.push(`/listing/${listing.id}`)} style={{ marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Monogram initials={listing.initials} color={listing.accent} size={52} />
        <View style={{ flex: 1, marginLeft: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Body size={15.5} weight="700">{listing.pro}</Body>
            {listing.idVerified ? <Icon name="verified" size={15} color={HC.sage} style={{ marginLeft: 6 }} /> : null}
          </View>
          <Body size={13} color={HC.muted} style={{ marginTop: 2 }}>{listing.title}</Body>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
            <RatingChip rating={listing.rating} />
            <Body size={13} weight="600" color={HC.terracotta} style={{ marginLeft: 10 }}>
              from {formatPrice(currency, fromPriceUsd(listing))}
            </Body>
            {listing.instantBook ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }}>
                <Icon name="bolt" size={14} color={HC.gold} />
                <Body size={12} weight="600" color={HC.gold}>Instant</Body>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </SoftCard>
  );
}
