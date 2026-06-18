import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Icon, Monogram } from '../components/ui';
import { CONVERSATION, ChatMessage, byId } from '../src/data';
import { Fonts, HC } from '../src/theme';

export default function Conversation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const l = byId(id ?? 'maya');
  const [messages, setMessages] = useState<ChatMessage[]>([...CONVERSATION]);
  const [text, setText] = useState('');

  const send = () => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { text: text.trim(), mine: true }]);
    setText('');
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <View style={{ flexDirection: 'row', alignItems: 'center', height: 56, paddingHorizontal: 16 }}>
        <Pressable onPress={() => router.back()} hitSlop={10}><Icon name="arrow-back" size={24} color={HC.ink} /></Pressable>
        <Monogram initials={l.initials} color={HC.terracotta} size={38} />
        <View style={{ marginLeft: 10 }}>
          <Body size={15.5} weight="700">{l.pro}</Body>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: HC.sage }} />
            <Body size={12} color={HC.sage} style={{ marginLeft: 5 }}>Active now</Body>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}>
          {messages.map((m, i) => <Bubble key={i} m={m} />)}
        </ScrollView>

        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, backgroundColor: HC.card, borderTopWidth: 1, borderTopColor: HC.hairline }}>
          <View style={{ flex: 1, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: HC.bg, borderRadius: 40 }}>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Message..."
              placeholderTextColor={HC.mutedLight}
              onSubmitEditing={send}
              style={{ fontFamily: Fonts.body, fontSize: 14.5, color: HC.ink }}
            />
          </View>
          <Pressable onPress={send} style={{ width: 44, height: 44, borderRadius: 22, marginLeft: 10, backgroundColor: HC.terracotta, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="arrow-upward" size={22} color="#fff" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Bubble({ m }: { m: ChatMessage }) {
  if (m.system) {
    return (
      <View style={{ alignSelf: 'center', flexDirection: 'row', alignItems: 'center', marginVertical: 10, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 40, backgroundColor: HC.sageTint }}>
        <Icon name="check-circle" size={14} color={HC.sage} />
        <Body size={12.5} weight="600" color={HC.forest} style={{ marginLeft: 6 }}>{m.text}</Body>
      </View>
    );
  }
  return (
    <View style={{ alignSelf: m.mine ? 'flex-end' : 'flex-start', maxWidth: '76%', marginVertical: 5, paddingHorizontal: 15, paddingVertical: 11,
      backgroundColor: m.mine ? HC.terracotta : HC.card, borderWidth: m.mine ? 0 : 1, borderColor: HC.hairline,
      borderTopLeftRadius: 18, borderTopRightRadius: 18, borderBottomLeftRadius: m.mine ? 18 : 4, borderBottomRightRadius: m.mine ? 4 : 18 }}>
      <Body size={14.5} color={m.mine ? '#fff' : HC.ink} style={{ lineHeight: 20 }}>{m.text}</Body>
    </View>
  );
}
