import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { PurchasesPackage } from 'react-native-purchases';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { t } from '@/i18n';
import { track } from '@/native/analytics';
import { buy, loadPackages, purchasesReady, restore, trialDays } from '@/native/purchases';

// Apple's standard license agreement; replace it if you have your own terms.
const TERMS_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
const PRIVACY_URL = process.env.EXPO_PUBLIC_PRIVACY_URL;

function period(pkg: PurchasesPackage) {
  switch (pkg.packageType) {
    case 'ANNUAL':
      return t({ en: 'per year', tr: 'yıllık' });
    case 'MONTHLY':
      return t({ en: 'per month', tr: 'aylık' });
    case 'WEEKLY':
      return t({ en: 'per week', tr: 'haftalık' });
    case 'LIFETIME':
      return t({ en: 'once, yours for good', tr: 'tek seferlik, süresiz' });
    default:
      return '';
  }
}

export default function PaywallScreen() {
  const theme = useTheme();
  const [packages, setPackages] = useState<PurchasesPackage[] | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    track('paywall_shown');
    loadPackages()
      .then(setPackages)
      .catch(() => setPackages([]));
  }, []);

  async function onBuy(pkg: PurchasesPackage) {
    setBusy(true);
    try {
      if ((await buy(pkg)) === 'bought') router.back();
    } catch {
      Alert.alert(t({ en: 'The purchase did not go through', tr: 'Satın alma tamamlanamadı' }), t({ en: 'You were not charged. Try again in a moment.', tr: 'Ücret alınmadı. Biraz sonra tekrar dene.' }));
    } finally {
      setBusy(false);
    }
  }

  async function onRestore() {
    setBusy(true);
    try {
      if (await restore()) router.back();
      else Alert.alert(t({ en: 'Nothing to restore', tr: 'Geri yüklenecek satın alma yok' }), t({ en: 'No purchase was found for this Apple ID.', tr: 'Bu Apple kimliğinde satın alma bulunamadı.' }));
    } catch {
      Alert.alert(t({ en: 'Restore failed', tr: 'Geri yükleme başarısız' }), t({ en: 'Check your connection and try again.', tr: 'Bağlantını kontrol edip tekrar dene.' }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="subtitle">{t({ en: 'Go Pro', tr: "Pro'ya geç" })}</ThemedText>
          <ThemedText themeColor="textSecondary">
            {t({ en: 'Say in one sentence what Pro unlocks.', tr: "Pro'nun neyi açtığını tek cümleyle yaz." })}
          </ThemedText>

          {!purchasesReady && (
            <ThemedText type="code">
              Set EXPO_PUBLIC_REVENUECAT_IOS_KEY in .env.local, then restart the dev server.
            </ThemedText>
          )}

          {packages === null && purchasesReady && <ActivityIndicator />}

          {packages?.map((pkg) => {
            const trial = trialDays(pkg);
            return (
              <Pressable
                key={pkg.identifier}
                disabled={busy}
                onPress={() => onBuy(pkg)}
                style={({ pressed }) => [styles.option, { backgroundColor: theme.backgroundElement, opacity: pressed || busy ? 0.6 : 1 }]}>
                <ThemedText type="smallBold">{pkg.product.title}</ThemedText>
                <ThemedText>
                  {pkg.product.priceString} {period(pkg)}
                </ThemedText>
                {trial > 0 && (
                  <ThemedText type="small" themeColor="textSecondary">
                    {t({ en: `${trial} days free, then ${pkg.product.priceString} ${period(pkg)}. Cancel anytime.`, tr: `${trial} gün ücretsiz, sonra ${period(pkg)} ${pkg.product.priceString}. İstediğin zaman iptal et.` })}
                  </ThemedText>
                )}
              </Pressable>
            );
          })}

          <Pressable onPress={onRestore} disabled={busy || !purchasesReady}>
            <ThemedText type="link">{t({ en: 'Restore purchases', tr: 'Satın alımları geri yükle' })}</ThemedText>
          </Pressable>

          <ThemedView style={styles.legal}>
            <Pressable onPress={() => WebBrowser.openBrowserAsync(TERMS_URL)}>
              <ThemedText type="small" themeColor="textSecondary">
                {t({ en: 'Terms of Use', tr: 'Kullanım Koşulları' })}
              </ThemedText>
            </Pressable>
            {PRIVACY_URL && (
              <Pressable onPress={() => WebBrowser.openBrowserAsync(PRIVACY_URL)}>
                <ThemedText type="small" themeColor="textSecondary">
                  {t({ en: 'Privacy Policy', tr: 'Gizlilik Politikası' })}
                </ThemedText>
              </Pressable>
            )}
          </ThemedView>

          <Pressable onPress={() => router.back()}>
            <ThemedText type="small" themeColor="textSecondary">
              {t({ en: 'Not now', tr: 'Şimdi değil' })}
            </ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  content: { padding: Spacing.four, gap: Spacing.three },
  option: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.one },
  legal: { flexDirection: 'row', gap: Spacing.three },
});
