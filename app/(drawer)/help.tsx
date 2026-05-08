import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';

const FAQ_ITEMS = [
  {
    q: 'How do I create a new trip?',
    a: 'Go to the Trips tab and tap the "+" button in the top right to add a new trip.',
  },
  {
    q: 'Can I use the app offline?',
    a: 'Yes! Enable Offline Maps in Settings → Offline Maps to download maps for use without internet.',
  },
  {
    q: 'How does deep linking work?',
    a: 'Use travelapp://trip/<tripId> to open any trip directly. Example: travelapp://trip/Paris2026',
  },
  {
    q: 'How do I test on Android emulator?',
    a: 'Run: adb shell am start -W -a android.intent.action.VIEW -d "travelapp://trip/Paris2026"',
  },
  {
    q: 'How do I report a bug?',
    a: 'Open Profile → Rate the App and use the feedback form, or contact support@travelapp.com',
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <TouchableOpacity
      style={styles.faqItem}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.8}
    >
      <View style={styles.faqHeader}>
        <Text style={styles.question}>{question}</Text>
        <Text style={styles.arrow}>{expanded ? '▲' : '▼'}</Text>
      </View>
      {expanded && <Text style={styles.answer}>{answer}</Text>}
    </TouchableOpacity>
  );
}

export default function HelpScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.banner}>
          <Text style={styles.bannerIcon}>💬</Text>
          <Text style={styles.bannerTitle}>How can we help?</Text>
          <Text style={styles.bannerSub}>Find answers to common questions below</Text>
        </View>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {FAQ_ITEMS.map((item, i) => (
          <FAQItem key={i} question={item.q} answer={item.a} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f8f8' },
  container: { padding: 16, paddingBottom: 32 },
  banner: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  bannerIcon: { fontSize: 40, marginBottom: 8 },
  bannerTitle: { fontSize: 20, fontWeight: '700', color: '#fff' },
  bannerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1a1a1a', marginBottom: 12 },
  faqItem: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  question: { fontSize: 15, fontWeight: '600', color: '#1a1a1a', flex: 1, marginRight: 8 },
  arrow: { fontSize: 12, color: '#aaa' },
  answer: { fontSize: 14, color: '#666', marginTop: 10, lineHeight: 20 },
});
