
import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const SAMPLE_HOTELS = [
  {
    id: "1",
    name: "Pullman Legian Bali",
    location: "Legian Beach, Bali",
    price: 220,
    rating: 4.9,
    image: require("../images/interior.png"),
    short: "Grand Deluxe Double with Private Pool",
  },
  {
    id: "2",
    name: "Seminyak Nusa Penida",
    location: "Nusa Penida, Bali",
    price: 180,
    rating: 4.7,
    image: require("../images/hotel.png"),
    short: "Seaside bungalows with private decks",
  },
  {
    id: "3",
    name: "The Paradise Resort",
    location: "Ubud, Bali",
    price: 300,
    rating: 5.0,
    image: require("../images/beach.png"),
    short: "Luxury resort with infinity pool",
  },
];

export default function ExploreScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [hotels, setHotels] = useState(SAMPLE_HOTELS);
  const [sortBy, setSortBy] = useState("rating"); 
  const [minPrice, setMinPrice] = useState(null);
  const [maxPrice, setMaxPrice] = useState(null);

  const filteredAndSorted = useMemo(() => {
    let list = hotels.slice();
    if (minPrice !== null) list = list.filter((h) => h.price >= minPrice);
    if (maxPrice !== null) list = list.filter((h) => h.price <= maxPrice);
    if (sortBy === "price") list.sort((a, b) => a.price - b.price);
    else list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [hotels, sortBy, minPrice, maxPrice]);

  const renderCard = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() => navigation.navigate("HotelDetails", { hotel: item })}
    >
      <Image source={item.image} style={styles.cardImage} />
      <View style={styles.cardBody}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.short}>{item.short}</Text>
        <View style={styles.metaRow}>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.location}>
            <Ionicons name="location-outline" size={13} color="#666" /> {item.location}
          </Text>
        </View>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>${item.price} / night</Text>
          <TouchableOpacity
            style={styles.bookNow}
            onPress={() => navigation.navigate("Booking", { hotel: item })}
          >
            <Text style={styles.bookNowText}>Book</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Explore</Text>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.controlBtn, sortBy === "rating" && styles.controlBtnActive]}
          onPress={() => setSortBy("rating")}
        >
          <Text style={[styles.controlText, sortBy === "rating" && styles.controlTextActive]}>
            Sort: Rating
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlBtn, sortBy === "price" && styles.controlBtnActive]}
          onPress={() => setSortBy("price")}
        >
          <Text style={[styles.controlText, sortBy === "price" && styles.controlTextActive]}>
            Sort: Price
          </Text>
        </TouchableOpacity>
      </View>

      {filteredAndSorted.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>No hotels found.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredAndSorted}
          keyExtractor={(item) => item.id}
          renderItem={renderCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const CARD_MARGIN = 12;
const CARD_WIDTH = width - CARD_MARGIN * 2;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { fontSize: 26, fontWeight: "700", color: "#000", padding: 16 },
  controls: { flexDirection: "row", paddingHorizontal: 16, marginBottom: 8 },
  controlBtn: {
    borderWidth: 1,
    borderColor: "#000",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 10,
  },
  controlBtnActive: { backgroundColor: "#000" },
  controlText: { color: "#000", fontWeight: "600" },
  controlTextActive: { color: "#fff" },
  listContent: { paddingHorizontal: CARD_MARGIN, paddingBottom: 24 },
  card: {
    width: CARD_WIDTH,
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    alignSelf: "center",
  },
  cardImage: { width: "100%", height: CARD_WIDTH * 0.45 },
  cardBody: { padding: 12 },
  name: { fontSize: 18, fontWeight: "700", color: "#000", marginBottom: 4 },
  short: { color: "#666", marginBottom: 8 },
  metaRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rating: { flexDirection: "row", alignItems: "center" },
  ratingText: { marginLeft: 6, fontWeight: "600", color: "#000" },
  location: { color: "#666", fontSize: 12 },
  bottomRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12 },
  price: { fontWeight: "700", fontSize: 16, color: "#000" },
  bookNow: { backgroundColor: "#000", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  bookNowText: { color: "#fff", fontWeight: "700" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { color: "#666" },
});

