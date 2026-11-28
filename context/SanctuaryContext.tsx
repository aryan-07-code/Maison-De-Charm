"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  FREE_SHIPPING_THRESHOLD,
  GIFT_TIERS,
  GiftTier,
  PRODUCTS,
} from "@/lib/catalog";
import {
  playCelestialChimeCascade,
  playConfirmationChime,
} from "@/lib/audio";

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  price: number;
  quantity: number;
  material?: string;
  size?: string;
  inscription?: string;
  bespokeCharms?: string[];
}

export interface SavedCreation {
  id: string;
  vesselId: string;
  vesselName: string;
  charmIds: string[];
  charmNames: string[];
  totalPrice: number;
  image: string;
  createdAt: string;
}

interface AddToCartInput {
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  price: number;
  quantity?: number;
  material?: string;
  size?: string;
  inscription?: string;
  bespokeCharms?: string[];
}

interface SanctuaryContextValue {
  cartItems: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  unlockedTiers: GiftTier[];
  nextTier: GiftTier | null;
  amountToNextTier: number;
  ladderProgressPercent: number;
  freeShippingUnlocked: boolean;
  amountToFreeShipping: number;
  wishlistSlugs: string[];
  savedCreations: SavedCreation[];
  waxSealEnabled: boolean;
  setWaxSealEnabled: (enabled: boolean) => void;
  waxSealMessage: string;
  setWaxSealMessage: (msg: string) => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isConciergeOpen: boolean;
  openConcierge: () => void;
  closeConcierge: () => void;
  isSplashVisible: boolean;
  dismissSplash: () => void;
  replaySplash: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  triggerChime: () => void;
  toastMessage: string | null;
  toastDetail: string | null;
  showToast: (message: string, detail?: string) => void;
  addToCart: (item: AddToCartInput) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string, name?: string) => void;
  isWishlisted: (slug: string) => boolean;
  saveCreation: (creation: Omit<SavedCreation, "id" | "createdAt">) => void;
  removeCreation: (id: string) => void;
  loadSampleBasket: () => void;
}

const SanctuaryContext = createContext<SanctuaryContextValue | null>(null);

const STORAGE_CART_KEY = "mdc_sanctuary_cart_v1";
const STORAGE_WISHLIST_KEY = "mdc_sanctuary_wishlist_v1";
const STORAGE_CREATIONS_KEY = "mdc_sanctuary_creations_v1";
const STORAGE_WAX_KEY = "mdc_sanctuary_wax_v1";
const SESSION_SPLASH_KEY = "mdc_splash_seen_v1";

export function launchStardustBurst(startX?: number, startY?: number) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const originX = startX ?? window.innerWidth / 2;
  const originY = startY ?? window.innerHeight - 100;
  const targetX = Math.max(window.innerWidth - 72, 60);
  const targetY = 48;

  for (let i = 0; i < 12; i++) {
    const star = document.createElement("div");
    star.style.position = "fixed";
    star.style.left = `${originX}px`;
    star.style.top = `${originY}px`;
    star.style.width = `${Math.random() * 5 + 4}px`;
    star.style.height = star.style.width;
    star.style.borderRadius = "9999px";
    star.style.backgroundColor = "#e4e8f1";
    star.style.boxShadow = "0 0 10px 2px rgba(210, 218, 232, 0.9)";
    star.style.pointerEvents = "none";
    star.style.zIndex = "9999";
    star.style.transition = "all 0.85s cubic-bezier(0.22, 1, 0.36, 1)";
    document.body.appendChild(star);

    const spreadX = (Math.random() - 0.5) * 90;
    const spreadY = (Math.random() - 0.5) * 90;

    requestAnimationFrame(() => {
      star.style.left = `${targetX + spreadX}px`;
      star.style.top = `${targetY + spreadY}px`;
      star.style.opacity = "0";
      star.style.transform = "scale(0.2)";
    });

    window.setTimeout(() => {
      star.remove();
    }, 920);
  }
}

export function SanctuaryProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistSlugs, setWishlistSlugs] = useState<string[]>([]);
  const [savedCreations, setSavedCreations] = useState<SavedCreation[]>([]);
  const [waxSealEnabled, setWaxSealEnabled] = useState<boolean>(true);
  const [waxSealMessage, setWaxSealMessage] = useState<string>("");
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [isSplashVisible, setIsSplashVisible] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastDetail, setToastDetail] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Hydrate persisted state from localStorage & sessionStorage once on mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const rawCart = localStorage.getItem(STORAGE_CART_KEY);
        if (rawCart) setCartItems(JSON.parse(rawCart) as CartItem[]);

        const rawWishlist = localStorage.getItem(STORAGE_WISHLIST_KEY);
        if (rawWishlist) setWishlistSlugs(JSON.parse(rawWishlist) as string[]);

        const rawCreations = localStorage.getItem(STORAGE_CREATIONS_KEY);
        if (rawCreations)
          setSavedCreations(JSON.parse(rawCreations) as SavedCreation[]);

        const rawWax = localStorage.getItem(STORAGE_WAX_KEY);
        if (rawWax) {
          const parsed = JSON.parse(rawWax) as {
            enabled?: boolean;
            message?: string;
          };
          if (typeof parsed.enabled === "boolean")
            setWaxSealEnabled(parsed.enabled);
          if (typeof parsed.message === "string")
            setWaxSealMessage(parsed.message);
        }

        const splashSeen = sessionStorage.getItem(SESSION_SPLASH_KEY);
        if (!splashSeen) {
          setIsSplashVisible(true);
        }
      } catch {
        // Ignore storage failures in private browsing
      } finally {
        setHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlistSlugs));
    } catch {
      // ignore
    }
  }, [wishlistSlugs, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_CREATIONS_KEY,
        JSON.stringify(savedCreations)
      );
    } catch {
      // ignore
    }
  }, [savedCreations, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_WAX_KEY,
        JSON.stringify({ enabled: waxSealEnabled, message: waxSealMessage })
      );
    } catch {
      // ignore
    }
  }, [waxSealEnabled, waxSealMessage, hydrated]);

  const showToast = useCallback((message: string, detail?: string) => {
    setToastMessage(message);
    setToastDetail(detail ?? null);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      setToastDetail(null);
    }, 3000);
  }, []);

  const dismissSplash = useCallback(() => {
    setIsSplashVisible(false);
    try {
      sessionStorage.setItem(SESSION_SPLASH_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  const replaySplash = useCallback(() => {
    setIsSplashVisible(true);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playConfirmationChime();
      }
      return next;
    });
  }, []);

  const triggerChime = useCallback(() => {
    if (soundEnabled) {
      playCelestialChimeCascade();
    }
  }, [soundEnabled]);

  const addToCart = useCallback(
    (input: AddToCartInput) => {
      const qty = Math.max(1, input.quantity ?? 1);
      const itemKey = [
        input.slug,
        input.material ?? "",
        input.size ?? "",
        input.inscription ?? "",
        (input.bespokeCharms ?? []).join(","),
      ].join("::");

      setCartItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.id === itemKey);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + qty,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: itemKey,
            slug: input.slug,
            name: input.name,
            subtitle: input.subtitle,
            image: input.image,
            price: input.price,
            quantity: qty,
            material: input.material,
            size: input.size,
            inscription: input.inscription,
            bespokeCharms: input.bespokeCharms,
          },
        ];
      });

      showToast(
        `Added ${input.name} to your sanctuary ✨`,
        `₹${(input.price * qty).toLocaleString("en-IN")}`
      );
    },
    [showToast]
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    showToast("Your celestial basket has been cleared");
  }, [showToast]);

  const loadSampleBasket = useCallback(() => {
    const velours = PRODUCTS.find(
      (p) => p.slug === "celestial-velours-charm-bag"
    );
    const extender = PRODUCTS.find(
      (p) => p.slug === "lumiere-pearl-extender"
    );
    if (!velours || !extender) return;
    setCartItems([
      {
        id: `${velours.slug}::Metal::Medium::::`,
        slug: velours.slug,
        name: velours.name,
        subtitle: "Material: Brushed Gold • Bas-Relief",
        image: velours.image,
        price: 2049,
        quantity: 1,
        material: "Metal",
        size: "Medium",
      },
      {
        id: `${extender.slug}::Brushed Gold & Pearl::5cm Extender::::`,
        slug: extender.slug,
        name: extender.name,
        subtitle: "Winged Golden Clasp 5cm",
        image: extender.image,
        price: extender.price,
        quantity: 1,
        material: "Brushed Gold & Pearl",
        size: "5cm Extender",
      },
    ]);
    showToast("Dream Basket curated ✨", "Tier 1 Gift Unlocked");
  }, [showToast]);

  const toggleWishlist = useCallback(
    (slug: string, name?: string) => {
      setWishlistSlugs((prev) => {
        const exists = prev.includes(slug);
        if (exists) {
          showToast(
            name ? `Removed ${name} from Keepsakes` : "Removed from Keepsakes"
          );
          return prev.filter((s) => s !== slug);
        } else {
          showToast(
            name
              ? `Saved ${name} to Keepsakes ♡`
              : "Saved to your Keepsakes ♡"
          );
          return [...prev, slug];
        }
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (slug: string) => wishlistSlugs.includes(slug),
    [wishlistSlugs]
  );

  const saveCreation = useCallback(
    (creation: Omit<SavedCreation, "id" | "createdAt">) => {
      const entry: SavedCreation = {
        ...creation,
        id: `creation-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setSavedCreations((prev) => [entry, ...prev]);
      showToast("Creation saved to your Keepsakes ✦");
    },
    [showToast]
  );

  const removeCreation = useCallback((id: string) => {
    setSavedCreations((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const unlockedTiers = useMemo(
    () => GIFT_TIERS.filter((tier) => cartSubtotal >= tier.threshold),
    [cartSubtotal]
  );

  const nextTier = useMemo(
    () => GIFT_TIERS.find((tier) => cartSubtotal < tier.threshold) ?? null,
    [cartSubtotal]
  );

  const amountToNextTier = useMemo(
    () => (nextTier ? Math.max(0, nextTier.threshold - cartSubtotal) : 0),
    [nextTier, cartSubtotal]
  );

  const ladderProgressPercent = useMemo(() => {
    const maxThreshold = GIFT_TIERS[GIFT_TIERS.length - 1].threshold;
    return Math.min(100, Math.round((cartSubtotal / maxThreshold) * 100));
  }, [cartSubtotal]);

  const freeShippingUnlocked = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const amountToFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - cartSubtotal
  );

  const value: SanctuaryContextValue = {
    cartItems,
    cartCount,
    cartSubtotal,
    unlockedTiers,
    nextTier,
    amountToNextTier,
    ladderProgressPercent,
    freeShippingUnlocked,
    amountToFreeShipping,
    wishlistSlugs,
    savedCreations,
    waxSealEnabled,
    setWaxSealEnabled,
    waxSealMessage,
    setWaxSealMessage,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    isSearchOpen,
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    isConciergeOpen,
    openConcierge: () => setIsConciergeOpen(true),
    closeConcierge: () => setIsConciergeOpen(false),
    isSplashVisible,
    dismissSplash,
    replaySplash,
    soundEnabled,
    toggleSound,
    triggerChime,
    toastMessage,
    toastDetail,
    showToast,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    saveCreation,
    removeCreation,
    loadSampleBasket,
  };

  return (
    <SanctuaryContext.Provider value={value}>
      {children}
    </SanctuaryContext.Provider>
  );
}

export function useSanctuary() {
  const ctx = useContext(SanctuaryContext);
  if (!ctx) {
    throw new Error("useSanctuary must be used within SanctuaryProvider");
  }
  return ctx;
}
