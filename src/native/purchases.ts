import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import Purchases, { type CustomerInfo, type PurchasesPackage } from 'react-native-purchases';

import { track } from '@/native/analytics';

// Public SDK keys from RevenueCat (Project settings → API keys). They are safe to ship in the app.
const KEY = Platform.select({
  ios: process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY,
  android: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY,
});
// The entitlement that unlocks the paid features, named as in RevenueCat.
const ENTITLEMENT = process.env.EXPO_PUBLIC_REVENUECAT_ENTITLEMENT ?? 'pro';

export const purchasesReady = !!KEY;

let pro = false;
const listeners = new Set<() => void>();

function onInfo(info: CustomerInfo) {
  const next = !!info.entitlements.active[ENTITLEMENT];
  if (next === pro) return;
  pro = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** True while the user has the entitlement. Re-renders when a purchase, a restore or an expiry lands. */
export function usePro() {
  return useSyncExternalStore(subscribe, () => pro, () => false);
}

let started = false;

/** Call once at launch. Without a key (Expo Go before setup, web) it does nothing. */
export function startPurchases() {
  if (started || !KEY) return;
  started = true;
  Purchases.configure({ apiKey: KEY });
  Purchases.addCustomerInfoUpdateListener(onInfo);
  Purchases.getCustomerInfo().then(onInfo).catch(() => {});
}

/** The packages of the current offering, in the order set in RevenueCat. */
export async function loadPackages(): Promise<PurchasesPackage[]> {
  if (!KEY) return [];
  const offerings = await Purchases.getOfferings();
  return offerings.current?.availablePackages ?? [];
}

/** 'bought' or 'cancelled'. Throws on a store error so the screen can say so. */
export async function buy(pkg: PurchasesPackage): Promise<'bought' | 'cancelled'> {
  const product = pkg.product.identifier;
  track('purchase_started', { product });
  try {
    const { customerInfo } = await Purchases.purchasePackage(pkg);
    onInfo(customerInfo);
    track('purchase_completed', { product, value: pkg.product.price, currency: pkg.product.currencyCode });
    return 'bought';
  } catch (e) {
    if ((e as { userCancelled?: boolean }).userCancelled) {
      track('purchase_cancelled', { product });
      return 'cancelled';
    }
    track('purchase_failed', { product });
    throw e;
  }
}

/** True when the restore found the entitlement. */
export async function restore(): Promise<boolean> {
  const info = await Purchases.restorePurchases();
  onInfo(info);
  const found = !!info.entitlements.active[ENTITLEMENT];
  track('purchase_restored', { found });
  return found;
}

/** Length of the package's free trial in days; 0 when it has none. */
export function trialDays(pkg: PurchasesPackage) {
  const intro = pkg.product.introPrice;
  if (!intro || intro.price > 0) return 0;
  const days = { DAY: 1, WEEK: 7, MONTH: 30, YEAR: 365 }[intro.periodUnit.toUpperCase()] ?? 1;
  return intro.periodNumberOfUnits * days;
}
