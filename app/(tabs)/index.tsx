import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import { StatusBar } from 'expo-status-bar';

const C = {
  bg: '#0a0a0a',
  card: '#0d1117',
  border: '#21262d',
  green: '#00ff41',
  greenDim: '#00c832',
  text: '#e6edf3',
  dim: '#8b949e',
  red: '#ff4757',
  orange: '#ffa502',
};

const CHARS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

type Options = { uppercase: boolean; lowercase: boolean; numbers: boolean; symbols: boolean };

function generate(length: number, opts: Options): string {
  let pool = '';
  if (opts.uppercase) pool += CHARS.uppercase;
  if (opts.lowercase) pool += CHARS.lowercase;
  if (opts.numbers) pool += CHARS.numbers;
  if (opts.symbols) pool += CHARS.symbols;
  if (!pool) return '';
  return Array.from({ length }, () => pool[Math.floor(Math.random() * pool.length)]).join('');
}

function strength(pwd: string, opts: Options) {
  if (!pwd) return { label: '---', color: C.dim, pct: 0 };
  let score = 0;
  if (opts.uppercase) score++;
  if (opts.lowercase) score++;
  if (opts.numbers) score++;
  if (opts.symbols) score++;
  if (pwd.length >= 16) score++;
  if (pwd.length >= 24) score++;
  if (score <= 2) return { label: 'ZAYIF', color: C.red, pct: score / 6 };
  if (score <= 4) return { label: 'ORTA', color: C.orange, pct: score / 6 };
  return { label: 'GUCLU', color: C.green, pct: score / 6 };
}

export default function PasswordGenerator() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [copied, setCopied] = useState(false);
  const [opts, setOpts] = useState<Options>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
  });

  const handleGenerate = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setPassword(generate(length, opts));
    setCopied(false);
  }, [length, opts]);

  const handleCopy = useCallback(async () => {
    if (!password) return;
    await Clipboard.setStringAsync(password);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [password]);

  const toggle = (key: keyof Options) => {
    const next = { ...opts, [key]: !opts[key] };
    if (!Object.values(next).some(Boolean)) return;
    setOpts(next);
  };

  const s = strength(password, opts);

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor={C.bg} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Ionicons name="shield-checkmark" size={36} color={C.green} />
          <Text style={styles.title}>CIPHER</Text>
          <Text style={styles.subtitle}>// şifre üretici</Text>
        </View>

        <View style={[styles.card, { borderColor: C.green }]}>
          <Text style={styles.cardLabel}>// ŞİFRE</Text>
          <Text style={styles.passwordText} numberOfLines={3} selectable>
            {password || '> butona bas ve şifreni üret_'}
          </Text>
          {!!password && (
            <View style={styles.strengthRow}>
              <View style={styles.strengthTrack}>
                <View style={[styles.strengthFill, { width: `${s.pct * 100}%`, backgroundColor: s.color }]} />
              </View>
              <Text style={[styles.strengthLabel, { color: s.color }]}>{s.label}</Text>
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>// UZUNLUK</Text>
          <View style={styles.lengthRow}>
            <TouchableOpacity onPress={() => setLength(l => Math.max(4, l - 1))} style={styles.lengthBtn}>
              <Ionicons name="remove" size={22} color={C.green} />
            </TouchableOpacity>
            <Text style={styles.lengthValue}>{length}</Text>
            <TouchableOpacity onPress={() => setLength(l => Math.min(64, l + 1))} style={styles.lengthBtn}>
              <Ionicons name="add" size={22} color={C.green} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>// KARAKTER SETİ</Text>
          {([
            ['uppercase', 'Büyük Harf', 'A-Z'],
            ['lowercase', 'Küçük Harf', 'a-z'],
            ['numbers', 'Rakam', '0-9'],
            ['symbols', 'Sembol', '!@#$...'],
          ] as const).map(([key, label, sub]) => (
            <View key={key} style={styles.optRow}>
              <View>
                <Text style={styles.optLabel}>{label}</Text>
                <Text style={styles.optSub}>{sub}</Text>
              </View>
              <Switch
                value={opts[key]}
                onValueChange={() => toggle(key)}
                trackColor={{ false: C.border, true: C.greenDim }}
                thumbColor={opts[key] ? C.green : C.dim}
              />
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.genBtn} onPress={handleGenerate} activeOpacity={0.8}>
          <Ionicons name="sync" size={20} color={C.bg} />
          <Text style={styles.genBtnText}>ŞİFRE ÜRET</Text>
        </TouchableOpacity>

        {!!password && (
          <TouchableOpacity
            style={[styles.copyBtn, copied && styles.copyBtnActive]}
            onPress={handleCopy}
            activeOpacity={0.8}
          >
            <Ionicons name={copied ? 'checkmark' : 'copy-outline'} size={20} color={copied ? C.bg : C.green} />
            <Text style={[styles.copyBtnText, copied && { color: C.bg }]}>
              {copied ? 'KOPYALANDI!' : 'KOPYALA'}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  scroll: { padding: 20, paddingTop: 64, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 28 },
  title: { fontSize: 30, fontWeight: '900', color: C.green, letterSpacing: 8, marginTop: 8 },
  subtitle: { fontSize: 12, color: C.dim, letterSpacing: 2, marginTop: 4, fontFamily: 'monospace' },
  card: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  cardLabel: { fontSize: 10, color: C.greenDim, letterSpacing: 2, marginBottom: 10, fontFamily: 'monospace' },
  passwordText: { fontFamily: 'monospace', fontSize: 15, color: C.green, lineHeight: 24 },
  strengthRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 10 },
  strengthTrack: { flex: 1, height: 3, backgroundColor: C.border, borderRadius: 2, overflow: 'hidden' },
  strengthFill: { height: '100%', borderRadius: 2 },
  strengthLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 2, width: 50 },
  lengthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  lengthBtn: {
    width: 44, height: 44, borderRadius: 8,
    borderWidth: 1, borderColor: C.green,
    alignItems: 'center', justifyContent: 'center',
  },
  lengthValue: { fontSize: 32, fontWeight: '700', color: C.green, fontFamily: 'monospace' },
  optRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.border,
  },
  optLabel: { fontSize: 14, color: C.text },
  optSub: { fontSize: 11, color: C.dim, marginTop: 2, fontFamily: 'monospace' },
  genBtn: {
    backgroundColor: C.green, borderRadius: 8, padding: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, marginTop: 8, marginBottom: 12,
  },
  genBtnText: { fontSize: 15, fontWeight: '900', color: C.bg, letterSpacing: 4 },
  copyBtn: {
    borderWidth: 1, borderColor: C.green, borderRadius: 8, padding: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
  },
  copyBtnActive: { backgroundColor: C.green },
  copyBtnText: { fontSize: 15, fontWeight: '700', color: C.green, letterSpacing: 2 },
});
