import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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

const TIPS = [
  {
    icon: 'key-outline' as const,
    title: 'Uzun Şifre Kullan',
    body: 'En az 16 karakter kullan. Her ek karakter, kaba kuvvet saldırısına karşı direnci üstel olarak artırır.',
    level: 'TEMEL',
    color: C.green,
  },
  {
    icon: 'shuffle-outline' as const,
    title: 'Her Hesaba Farklı Şifre',
    body: 'Aynı şifreyi birden fazla yerde kullanma. Bir servis sızarsa diğer hesapların güvende kalır.',
    level: 'TEMEL',
    color: C.green,
  },
  {
    icon: 'phone-portrait-outline' as const,
    title: '2FA Aktif Et',
    body: 'İki faktörlü doğrulama, şifren ele geçirilse bile hesabını korur. Authenticator uygulaması SMS\'ten daha güvenlidir.',
    level: 'ÖNEMLİ',
    color: C.orange,
  },
  {
    icon: 'shield-outline' as const,
    title: 'Şifre Yöneticisi Kullan',
    body: 'Bitwarden, 1Password gibi araçlar şifrelerini şifreli kasada tutar. Böylece sadece bir ana şifre hatırlaman yeterli.',
    level: 'ÖNEMLİ',
    color: C.orange,
  },
  {
    icon: 'wifi-outline' as const,
    title: 'Halka Açık Wi-Fi\'de Dikkat',
    body: 'Herkese açık ağlarda hassas işlem yapma. VPN kullanmak trafiğini şifreler ve araya girme saldırılarını engeller.',
    level: 'İLERİ',
    color: C.red,
  },
  {
    icon: 'mail-outline' as const,
    title: 'Phishing\'e Dikkat',
    body: 'Şüpheli e-posta linklerine tıklama. Bankan veya servisin senden asla e-posta ile şifre istemez.',
    level: 'TEMEL',
    color: C.green,
  },
  {
    icon: 'refresh-outline' as const,
    title: 'Düzenli Güncelle',
    body: 'Kritik hesapların (e-posta, banka) şifrelerini her 3-6 ayda bir yenile. Sızıntı haberlerini takip et.',
    level: 'İLERİ',
    color: C.red,
  },
];

function TipCard({ icon, title, body, level, color }: typeof TIPS[0]) {
  const [open, setOpen] = useState(false);
  return (
    <TouchableOpacity style={styles.tip} onPress={() => setOpen(o => !o)} activeOpacity={0.8}>
      <View style={styles.tipHeader}>
        <View style={[styles.tipIconBox, { borderColor: color }]}>
          <Ionicons name={icon} size={18} color={color} />
        </View>
        <View style={styles.tipMeta}>
          <Text style={styles.tipTitle}>{title}</Text>
          <Text style={[styles.tipLevel, { color }]}>{level}</Text>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={C.dim} />
      </View>
      {open && <Text style={styles.tipBody}>{body}</Text>}
    </TouchableOpacity>
  );
}

export default function SecurityTips() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor={C.bg} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Ionicons name="lock-closed" size={36} color={C.green} />
          <Text style={styles.title}>GÜVENLİK</Text>
          <Text style={styles.subtitle}>// ipuçları & en iyi pratikler</Text>
        </View>

        <View style={styles.legend}>
          {[['TEMEL', C.green], ['ÖNEMLİ', C.orange], ['İLERİ', C.red]].map(([label, color]) => (
            <View key={label} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: color as string }]} />
              <Text style={[styles.legendText, { color: color as string }]}>{label}</Text>
            </View>
          ))}
        </View>

        {TIPS.map((tip) => (
          <TipCard key={tip.title} {...tip} />
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>// güvenli bir dijital hayat için bilgi en iyi silahındır</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  scroll: { padding: 20, paddingTop: 64, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 28, fontWeight: '900', color: C.green, letterSpacing: 6, marginTop: 8 },
  subtitle: { fontSize: 12, color: C.dim, letterSpacing: 1, marginTop: 4, fontFamily: 'monospace' },
  legend: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginBottom: 20 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  tip: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
  },
  tipHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  tipIconBox: {
    width: 36, height: 36, borderRadius: 8, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  tipMeta: { flex: 1 },
  tipTitle: { fontSize: 14, fontWeight: '600', color: C.text },
  tipLevel: { fontSize: 10, fontWeight: '700', letterSpacing: 2, marginTop: 2 },
  tipBody: {
    fontSize: 13, color: C.dim, lineHeight: 20,
    marginTop: 12, paddingTop: 12,
    borderTopWidth: 1, borderTopColor: C.border,
  },
  footer: { marginTop: 16, alignItems: 'center' },
  footerText: { fontSize: 11, color: C.border, fontFamily: 'monospace', textAlign: 'center' },
});
