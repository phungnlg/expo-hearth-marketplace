import { create } from 'zustand';
import {
  Category,
  CURRENCIES,
  Currency,
  Listing,
  LISTINGS,
  MODERATION,
  ModerationItem,
  byId,
  fromPriceUsd,
} from './data';

export type Filters = {
  category: Category | null;
  maxPriceUsd: number; // < 80 active, 999 = any
  radiusMi: number;
  verifiedOnly: boolean;
  instantOnly: boolean;
};

const DEFAULT_FILTERS: Filters = {
  category: null,
  maxPriceUsd: 80,
  radiusMi: 5,
  verifiedOnly: false,
  instantOnly: false,
};

export const activeFilterCount = (f: Filters): number =>
  (f.category ? 1 : 0) +
  (f.maxPriceUsd < 80 ? 1 : 0) +
  (f.radiusMi < 25 ? 1 : 0) +
  (f.verifiedOnly ? 1 : 0) +
  (f.instantOnly ? 1 : 0);

type State = {
  currency: Currency;
  filters: Filters;
  saved: Set<string>;
  selectedSession: Record<string, string>; // listingId -> sessionId
  bookingSlot: string;
  atMyPlace: boolean;
  moderation: ModerationItem[];

  setCurrency: (c: Currency) => void;
  setFilters: (patch: Partial<Filters>) => void;
  resetFilters: () => void;
  toggleSaved: (id: string) => void;
  selectSession: (listingId: string, sessionId: string) => void;
  setSlot: (s: string) => void;
  setAtMyPlace: (v: boolean) => void;
  resolveModeration: (id: string) => void;
};

export const useStore = create<State>((set) => ({
  currency: CURRENCIES[0],
  filters: DEFAULT_FILTERS,
  saved: new Set<string>(['priya']),
  selectedSession: {},
  bookingSlot: '11:30 AM',
  atMyPlace: true,
  moderation: [...MODERATION],

  setCurrency: (c) => set({ currency: c }),
  setFilters: (patch) => set((s) => ({ filters: { ...s.filters, ...patch } })),
  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
  toggleSaved: (id) =>
    set((s) => {
      const next = new Set(s.saved);
      next.has(id) ? next.delete(id) : next.add(id);
      return { saved: next };
    }),
  selectSession: (listingId, sessionId) =>
    set((s) => ({ selectedSession: { ...s.selectedSession, [listingId]: sessionId } })),
  setSlot: (s) => set({ bookingSlot: s }),
  setAtMyPlace: (v) => set({ atMyPlace: v }),
  resolveModeration: (id) =>
    set((s) => ({ moderation: s.moderation.filter((m) => m.id !== id) })),
}));

// The session selected for a listing (defaults to its first option).
export const selectedSessionFor = (state: State, listing: Listing) => {
  const id = state.selectedSession[listing.id];
  return listing.sessions.find((x) => x.id === id) ?? listing.sessions[0];
};

export const formatPrice = (currency: Currency, usd: number, decimals = false): string => {
  const v = usd * currency.rate;
  return `${currency.symbol}${decimals ? v.toFixed(2) : Math.round(v)}`;
};

// Filtered + sorted search results.
export const searchResults = (f: Filters): Listing[] =>
  LISTINGS.filter((l) => {
    if (f.category && l.category !== f.category) return false;
    if (f.verifiedOnly && !(l.idVerified && l.backgroundChecked)) return false;
    if (f.instantOnly && !l.instantBook) return false;
    if (l.distanceMi > f.radiusMi) return false;
    if (f.maxPriceUsd < 80 && fromPriceUsd(l) > f.maxPriceUsd) return false;
    return true;
  }).sort((a, b) => b.rating - a.rating);

export { byId };
