import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Display, HearthButton, Icon } from '../components/ui';
import { CATEGORIES, Category } from '../src/data';
import { Fonts, HC } from '../src/theme';

export default function CreateListing() {
  const router = useRouter();
  const [category, setCategory] = useState<Category>('wellness');

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <View style={{ flexDirection: 'row', alignItems: 'center', height: 52, paddingHorizontal: 16 }}>
        <Pressable onPress={() => router.back()} hitSlop={10}><Icon name="arrow-back" size={24} color={HC.ink} /></Pressable>
        <Display size={18} style={{ flex: 1, marginLeft: 12 }}>New listing</Display>
        <Body size={13.5} weight="600" color={HC.muted}>Draft</Body>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <Label text="Cover photos" />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Photo /><Photo /><Photo filled />
        </View>

        <Label text="Title" />
        <Field placeholder="e.g. Deep-tissue & sports massage" />

        <Label text="Category" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {CATEGORIES.map((c) => {
            const sel = category === c.key;
            return (
              <Pressable key={c.key} onPress={() => setCategory(c.key)} style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 40, backgroundColor: sel ? HC.terracotta : HC.card, borderWidth: 1, borderColor: sel ? HC.terracotta : HC.hairline }}>
                <Icon name={c.icon as any} size={15} color={sel ? '#fff' : HC.inkSoft} style={{ marginRight: 6 }} />
                <Body size={13.5} weight="600" color={sel ? '#fff' : HC.ink}>{c.label}</Body>
              </Pressable>
            );
          })}
        </View>

        <Label text="About this session" />
        <Field placeholder="What members can expect, what you bring..." lines={4} />

        <Label text="Sessions & pricing" />
        <PriceRow name="60 min - Full body" price="$90" />
        <View style={{ height: 10 }} />
        <PriceRow name="90 min - Deep recovery" price="$130" />
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
          <Icon name="add-circle-outline" size={18} color={HC.terracotta} />
          <Body size={14} weight="600" color={HC.terracotta} style={{ marginLeft: 8 }}>Add another option</Body>
        </View>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 24 }}>
          <HearthButton label="Preview" filled={false} onPress={() => {}} style={{ flex: 1 }} />
          <HearthButton label="Publish listing" onPress={() => router.back()} style={{ flex: 1 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const Label = ({ text }: { text: string }) => <Body size={15} weight="700" style={{ marginTop: 20, marginBottom: 10 }}>{text}</Body>;

const Photo = ({ filled }: { filled?: boolean }) => (
  <View style={{ flex: 1, aspectRatio: 1, borderRadius: 14, backgroundColor: filled ? HC.peach : HC.card, borderWidth: filled ? 0 : 1, borderColor: HC.hairline, alignItems: 'center', justifyContent: 'center' }}>
    <Icon name={filled ? 'image' : 'add'} size={24} color={filled ? '#fff' : HC.mutedLight} />
  </View>
);

const Field = ({ placeholder, lines = 1 }: { placeholder: string; lines?: number }) => (
  <View style={{ backgroundColor: HC.card, borderRadius: 14, borderWidth: 1, borderColor: HC.hairline, paddingHorizontal: 16, paddingVertical: 12 }}>
    <TextInput placeholder={placeholder} placeholderTextColor={HC.mutedLight} multiline={lines > 1} style={{ fontFamily: Fonts.body, fontSize: 15, color: HC.ink, minHeight: lines > 1 ? lines * 20 : undefined, textAlignVertical: 'top' }} />
  </View>
);

const PriceRow = ({ name, price }: { name: string; price: string }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: HC.card, borderRadius: 14, borderWidth: 1, borderColor: HC.hairline }}>
    <Icon name="schedule" size={18} color={HC.inkSoft} />
    <Body size={14.5} weight="600" style={{ flex: 1, marginLeft: 10 }}>{name}</Body>
    <Display size={16}>{price}</Display>
  </View>
);
