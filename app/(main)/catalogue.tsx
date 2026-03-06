import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Animated,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "../../src/tokens";
import { BottomNav } from "../../src/components/BottomNav";
import { useFadeIn } from "../../src/hooks/useFadeIn";

const FILTERS = ["All", "In Stock", "Out of Stock"];

interface Product {
  id: string;
  name: string;
  brand: string;
  price: string;
  stock: number;
  deliveryAvailable: boolean;
  offerTag?: string;
  returnPolicy: string;
}

const PRODUCTS: Product[] = [
  { id: "1", name: "Galaxy S24 Ultra", brand: "Samsung", price: "₹1,29,999", stock: 3, deliveryAvailable: true, offerTag: "Free cover", returnPolicy: "7-day return" },
  { id: "2", name: "iPhone 15 Pro Max", brand: "Apple", price: "₹1,59,900", stock: 2, deliveryAvailable: true, returnPolicy: "15-day return" },
  { id: "3", name: "WH-1000XM5", brand: "Sony", price: "₹28,999", stock: 5, deliveryAvailable: true, offerTag: "-10%", returnPolicy: "7-day return" },
  { id: "4", name: "Galaxy Tab S9 FE", brand: "Samsung", price: "₹44,999", stock: 0, deliveryAvailable: false, returnPolicy: "No returns" },
  { id: "5", name: "OnePlus 12", brand: "OnePlus", price: "₹64,999", stock: 1, deliveryAvailable: true, returnPolicy: "7-day return" },
  { id: "6", name: "AirPods Pro 2", brand: "Apple", price: "₹24,900", stock: 8, deliveryAvailable: false, offerTag: "Bundle", returnPolicy: "30-day return" },
  { id: "7", name: "Pixel 8 Pro", brand: "Google", price: "₹1,06,999", stock: 0, deliveryAvailable: false, returnPolicy: "No returns" },
  { id: "8", name: "Galaxy Watch 6", brand: "Samsung", price: "₹29,999", stock: 4, deliveryAvailable: true, returnPolicy: "7-day return" },
];

const ACTIVE_OFFERS = PRODUCTS.filter((p) => p.offerTag);
const OFFER_SUMMARY_TEXT = ACTIVE_OFFERS.length > 0
  ? `${ACTIVE_OFFERS.length} active: ${ACTIVE_OFFERS.slice(0, 2).map((p) => `${p.offerTag} with ${p.name.split(" ")[0].toLowerCase()}`).join(" · ")}${ACTIVE_OFFERS.length > 2 ? ` · ${ACTIVE_OFFERS.length - 2} more` : ""}`
  : "";

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) {
    return (
      <View style={[stockStyles.badge, { backgroundColor: tokens.color.negativeSoft }]}>
        <Text style={[stockStyles.text, { color: tokens.color.negative }]}>Out of stock</Text>
      </View>
    );
  }
  return (
    <View style={[stockStyles.badge, { backgroundColor: tokens.color.positiveSoft }]}>
      <Text style={[stockStyles.text, { color: tokens.color.positive }]}>{stock} in stock</Text>
    </View>
  );
}

const stockStyles = StyleSheet.create({
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: tokens.radius.pill },
  text: { fontSize: 11, fontFamily: tokens.font.semiBold },
});

export default function Catalogue() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  const fadeHeader = useFadeIn(0);
  const fadeSearch = useFadeIn(0.06);
  const fadeFilters = useFadeIn(0.1);
  const fadeList = useFadeIn(0.16);

  const filtered = PRODUCTS.filter((p) => {
    const matchesSearch =
      search === "" ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "In Stock" && p.stock > 0) ||
      (activeFilter === "Out of Stock" && p.stock === 0);
    return matchesSearch && matchesFilter;
  });

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        {/* Compressed Header */}
        <Animated.View style={[fadeHeader, styles.header]}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Catalogue</Text>
            <Pressable
              onPress={() => router.push("/(main)/offer-management")}
              style={styles.offersPill}
            >
              <Text style={styles.offersPillText}>Offers</Text>
              <View style={styles.offersPillBadge}>
                <Text style={styles.offersPillBadgeText}>
                  {ACTIVE_OFFERS.length}
                </Text>
              </View>
            </Pressable>
          </View>

          {/* Active offers summary bar */}
          {ACTIVE_OFFERS.length > 0 && (
            <View style={styles.offersSummaryBar}>
              <Text style={styles.offersSummaryText}>{OFFER_SUMMARY_TEXT}</Text>
            </View>
          )}
        </Animated.View>

        {/* Search */}
        <Animated.View style={[fadeSearch, styles.searchContainer]}>
          <View style={[styles.searchInput, searchFocused && styles.searchInputFocused]}>
            <TextInput
              style={styles.searchText}
              value={search}
              onChangeText={setSearch}
              placeholder="Search your products"
              placeholderTextColor={tokens.color.textTer}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </View>
        </Animated.View>

        {/* Filter pills */}
        <Animated.View style={[fadeFilters, styles.filtersRow]}>
          {FILTERS.map((f) => {
            const active = activeFilter === f;
            return (
              <Pressable
                key={f}
                onPress={() => setActiveFilter(f)}
                style={[styles.filterPill, active && styles.filterPillActive]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{f}</Text>
              </Pressable>
            );
          })}
        </Animated.View>

        {/* Product list */}
        <Animated.View style={[fadeList, styles.listContainer]}>
          {filtered.map((product, i) => (
            <Pressable
              key={product.id}
              onPress={() => router.push("/(main)/product-detail")}
              style={[styles.productRow, i < filtered.length - 1 && styles.productRowBorder]}
            >
              {/* Info */}
              <View style={styles.productInfo}>
                <Text style={styles.productBrand}>{product.brand}</Text>
                <Text style={styles.productName}>{product.name}</Text>
                <View style={styles.productBottom}>
                  <Text style={styles.productPrice}>{product.price}</Text>
                  <StockBadge stock={product.stock} />
                </View>
                <View style={styles.productIndicators}>
                  {product.deliveryAvailable && (
                    <View style={styles.indicatorPill}>
                      <Text style={styles.indicatorText}>Delivery</Text>
                    </View>
                  )}
                  {product.offerTag && (
                    <View style={[styles.indicatorPill, styles.indicatorOffer]}>
                      <Text style={[styles.indicatorText, styles.indicatorOfferText]}>
                        {product.offerTag}
                      </Text>
                    </View>
                  )}
                  <View style={[styles.indicatorPill, styles.indicatorReturn]}>
                    <Text style={[styles.indicatorText, styles.indicatorReturnText]}>
                      {product.returnPolicy}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Chevron */}
              <View style={styles.chevronRight}>
                <View style={[styles.chevronLine, styles.chevronLineTop]} />
                <View style={[styles.chevronLine, styles.chevronLineBot]} />
              </View>
            </Pressable>
          ))}

          {filtered.length === 0 && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No products found</Text>
            </View>
          )}

          <View style={{ height: 100 }} />
        </Animated.View>
      </ScrollView>

      {/* FAB */}
      <Pressable
        style={styles.fab}
        onPress={() => router.push("/(main)/add-product")}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  // Header
  header: { paddingTop: 52, paddingHorizontal: 24, paddingBottom: 8 },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: tokens.font.extraBold,
    color: tokens.color.text,
    letterSpacing: -0.36,
  },
  headerCount: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  offersPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.offerSoft,
  },
  offersPillText: {
    fontSize: 13,
    fontFamily: tokens.font.bold,
    color: tokens.color.offer,
  },
  offersPillBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: tokens.color.offer,
    alignItems: "center",
    justifyContent: "center",
  },
  offersPillBadgeText: {
    fontSize: 11,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
  },
  offersSummaryBar: {
    borderLeftWidth: 4,
    borderLeftColor: tokens.color.offer,
    backgroundColor: "rgba(255,243,230,0.38)",
    borderTopRightRadius: tokens.radius.md,
    borderBottomRightRadius: tokens.radius.md,
    padding: 10,
    paddingHorizontal: 14,
    marginTop: 10,
  },
  offersSummaryText: {
    fontSize: 12,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.offer,
  },
  // Search
  searchContainer: { paddingHorizontal: 24, marginBottom: 14 },
  searchInput: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.card,
  },
  searchInputFocused: {
    backgroundColor: tokens.color.accentSoft,
    borderColor: tokens.color.accent,
  },
  searchText: {
    flex: 1,
    fontSize: 16,
    fontFamily: tokens.font.medium,
    color: tokens.color.text,
    padding: 0,
  },
  // Filters
  filtersRow: {
    flexDirection: "row",
    paddingHorizontal: 24,
    gap: 8,
    marginBottom: 16,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: tokens.radius.pill,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.card,
  },
  filterPillActive: {
    backgroundColor: tokens.color.text,
    borderColor: tokens.color.text,
  },
  filterText: {
    fontSize: 13,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.textSec,
  },
  filterTextActive: {
    color: tokens.color.textOn,
  },
  // Count
  countRow: { paddingHorizontal: 24, marginBottom: 8 },
  countText: {
    fontSize: 13,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  // Product list
  listContainer: { paddingHorizontal: 24 },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 14,
  },
  productRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
  },
  productInfo: { flex: 1 },
  productBrand: {
    fontSize: 12,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  productName: {
    fontSize: 15,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.text,
    marginTop: 1,
    lineHeight: 20,
  },
  productBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  productPrice: {
    fontSize: 15,
    fontFamily: tokens.font.bold,
    color: tokens.color.text,
  },
  productIndicators: {
    flexDirection: "row",
    gap: 6,
    marginTop: 6,
  },
  indicatorPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.positiveSoft,
  },
  indicatorText: {
    fontSize: 10,
    fontFamily: tokens.font.semiBold,
    color: tokens.color.positive,
  },
  indicatorOffer: {
    backgroundColor: tokens.color.offerSoft,
  },
  indicatorOfferText: {
    color: tokens.color.offer,
  },
  indicatorReturn: { backgroundColor: tokens.color.bgAlt },
  indicatorReturnText: { color: tokens.color.textTer },
  chevronRight: { width: 8, height: 14, justifyContent: "center" },
  chevronLine: {
    position: "absolute",
    width: 7,
    height: 1.5,
    backgroundColor: tokens.color.textTer,
    borderRadius: 1,
  },
  chevronLineTop: { top: 2, transform: [{ rotate: "45deg" }] },
  chevronLineBot: { bottom: 2, transform: [{ rotate: "-45deg" }] },
  // Empty
  emptyContainer: { paddingVertical: 60, alignItems: "center" },
  emptyText: {
    fontSize: 15,
    fontFamily: tokens.font.medium,
    color: tokens.color.textTer,
  },
  // FAB
  fab: {
    position: "absolute",
    bottom: 100,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: tokens.color.accent,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: tokens.color.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  fabText: {
    fontSize: 24,
    fontFamily: tokens.font.bold,
    color: tokens.color.textOn,
    marginTop: -2,
  },
});
